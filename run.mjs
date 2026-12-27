// Development commands for AuthStack. Run with no arguments for the list.

import { copyFileSync, existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { printKey, testPublicKey } from './scripts/license-key.mjs';
import { exec, main, openUrl, portOpen, run, RunError } from './scripts/run-lib.mjs';

const USAGE = `Usage: node run.mjs <target> <command>

  dotnet build|test|restore|clean
  ui install|build|test
  cli install|build|hint
  cli check [--api <url>] [--provider <id>] [--no-follow]
  demo build|dev
  license key [community|professional|enterprise] [--days <n> | --expired]
                      a license key for the demo, signed with a keypair made for it
  license sync        copy LICENSE into authstack-dotnet, authstack-ui and authstack-demo
  license check       fail if one of those copies differs from this one
  all build|test

  dynamo start        provision the authstack tables in the local DynamoDB
  dynamo stop         remove the authstack table-init container
  dynamo view         open the DynamoDB Admin UI

  pages sync          copy LICENSE into the authstack.id site (repos/authstack-pages)
  pages check         fail if the site's copy of LICENSE differs from this one

dynamo start needs DynamoDB Local running first, on port 8000 and the Docker network
local-dev; dynamo view needs DynamoDB Admin on port 8001.`;

const ROOT = import.meta.dirname;
const REPOS = join(ROOT, 'repos');
const SOLUTION = join(REPOS, 'authstack-dotnet', 'AuthStackId.AuthStack.sln');
const UI = join(REPOS, 'authstack-ui');
const CLI = join(REPOS, 'authstack-cli');
const CLI_ENTRY = join(CLI, 'dist', 'index.js');
const DEMO = join(REPOS, 'authstack-demo', 'Demo.csproj');
const DEMO_DOCKER = join(REPOS, 'authstack-demo', 'docker');
const LICENSE = join(ROOT, 'LICENSE');
const SITE_LICENSE = join(REPOS, 'authstack-pages', 'www', 'content', 'LICENSE.md');
const REPO_LICENSES = ['authstack-dotnet', 'authstack-ui', 'authstack-demo'].map(repo => join(REPOS, repo, 'LICENSE'));

const dotnet = verb => () => exec('dotnet', [verb, SOLUTION]);

// npm is a .cmd file on Windows, so it goes through the shell.
const npm = (dir, command) => () => run(command, { cwd: dir });

// The CLI is a built Node script, so it runs with this same Node.
const cli = (...args) => rest => exec(process.execPath, [CLI_ENTRY, ...args, ...rest], { cwd: CLI });

/** Runs every step even after one fails, then reports which did. */
function steps(title, list)
{
    const failed = [];
    for (const [name, step] of list)
    {
        console.log(`\n--- ${name} ---`);
        try
        {
            step();
        }
        catch (e)
        {
            if (!(e instanceof RunError)) throw e;
            if (!e.shown) console.error(e.message);
            failed.push(name);
        }
    }

    console.log('');
    if (failed.length) throw new RunError(`FAILED: ${failed.join(', ')}`, 1);
    console.log(`All ${title} steps passed.`);
}

/** Why `copy` isn't LICENSE byte for byte, or null when it is. */
function licenseCopyProblem(copy)
{
    if (!existsSync(copy)) return `Missing ${copy}`;
    return readFileSync(LICENSE).equals(readFileSync(copy)) ? null : `${copy} differs from LICENSE`;
}

// The site shows LICENSE as it is, so the repo-root file stays the source and the site's copy is
// generated from it. `check` is for CI and for a quick look before committing the site.
function pagesSync()
{
    copyFileSync(LICENSE, SITE_LICENSE);
    console.log(`LICENSE -> ${SITE_LICENSE}`);
}

function pagesCheck()
{
    const problem = licenseCopyProblem(SITE_LICENSE);
    if (problem) throw new RunError(`${problem} (run 'node run.mjs pages sync')`, 1);
    console.log('LICENSE copy is current');
}

// The .nupkg embeds authstack-dotnet's LICENSE and the npm tarball carries authstack-ui's, so the terms on
// nuget.org and npm are those copies. This file stays the source, and both commands need every clone.
function missingClones()
{
    return REPO_LICENSES.map(dirname).filter(clone => !existsSync(clone)).map(clone => `Missing ${clone} (clone it into repos/)`);
}

function licenseSync()
{
    const missing = missingClones();
    if (missing.length) throw new RunError(missing.join('\n'), 1);
    for (const copy of REPO_LICENSES)
    {
        copyFileSync(LICENSE, copy);
        console.log(`LICENSE -> ${copy}`);
    }
}

function licenseCheck()
{
    const stale = REPO_LICENSES.filter(copy => existsSync(dirname(copy))).map(licenseCopyProblem).filter(Boolean);
    const problems = [...missingClones(), ...stale];
    if (stale.length) problems.push("(run 'node run.mjs license sync')");
    if (problems.length) throw new RunError(problems.join('\n'), 1);
    console.log('LICENSE copies are current');
}

const demoBuild = () => exec('dotnet', ['build', DEMO]);

// A build trusts only the public keys compiled into it, so once a test keypair exists (`license key`)
// the demo is built to trust it. A published package never does.
const demoDev = () =>
{
    const trusted = testPublicKey();
    exec('dotnet', ['run', '--project', DEMO, ...(trusted ? [`-p:AuthStackLicensePublicKeys=${trusted}`] : [])]);
};

await main(USAGE, {
    dotnet: {
        build: dotnet('build'),
        test: dotnet('test'),
        restore: dotnet('restore'),
        clean: dotnet('clean'),
    },
    ui: {
        install: npm(UI, 'npm install'),
        build: npm(UI, 'npm run build'),
        test: npm(UI, 'npm test'),
    },
    cli: {
        install: npm(CLI, 'npm install'),
        build: npm(CLI, 'npm run build'),
        check: cli('check'),
        hint: cli('hint'),
    },
    demo: {
        build: demoBuild,
        dev: demoDev,
    },
    license: {
        key: printKey,
        sync: licenseSync,
        check: licenseCheck,
    },
    all: {
        build: () => steps('build', [
            ['dotnet build', dotnet('build')],
            ['ui build', npm(UI, 'npm run build')],
            ['cli build', npm(CLI, 'npm run build')],
            ['demo build', demoBuild],
        ]),
        test: () => steps('test', [
            ['dotnet test', dotnet('test')],
            ['ui test', npm(UI, 'npm test')],
            ['license check', licenseCheck],
        ]),
    },
    dynamo: {
        // The table step exits cleanly even when nothing answers, so check DynamoDB Local first.
        start: async () =>
        {
            if (!await portOpen(8000)) throw new RunError('dynamo start needs DynamoDB Local on port 8000: start it first', 1);
            exec('docker', ['compose', '-f', 'dynamo.yml', 'up', '--wait'], { cwd: DEMO_DOCKER });
        },
        stop: () => exec('docker', ['compose', '-f', 'dynamo.yml', 'down'], { cwd: DEMO_DOCKER }),
        view: () =>
        {
            console.log('Opening DynamoDB Admin UI at http://localhost:8001');
            openUrl('http://localhost:8001');
        },
    },
    pages: {
        sync: pagesSync,
        check: pagesCheck,
    },
});
