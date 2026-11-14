// Development commands for AuthStack. Run with no arguments for the list.

import { copyFileSync, existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { printKey, testPublicKey } from './scripts/license-key.mjs';
import { exec, main, openUrl, run, RunError } from './scripts/run-lib.mjs';

const USAGE = `Usage: node run.mjs <target> <command>

  dotnet build|test|restore|clean
  ui install|build|test
  cli install|build|hint
  cli check [--api <url>] [--provider <id>] [--no-follow]
  demo build|dev
  license key [community|professional|enterprise] [--days <n> | --expired | --no-date]
                      a license key for the demo, signed with a keypair made for it
  all build|test

  dynamo start        start the shared infra (_local), then provision the authstack tables
  dynamo stop         remove the authstack table-init container (the shared infra keeps running)
  dynamo view         open the DynamoDB Admin UI

  pages sync          copy LICENSE into the authstack.id site (repos/authstack-pages)
  pages check         fail if the site's copy of LICENSE differs from this one

The shared infra (DynamoDB, Mailpit) lives in _local. Start or stop it directly:
  cd ../_local && docker compose up -d
  cd ../_local && docker compose down`;

const ROOT = import.meta.dirname;
const REPOS = join(ROOT, 'repos');
const SOLUTION = join(REPOS, 'authstack-dotnet', 'AuthStackId.AuthStack.sln');
const UI = join(REPOS, 'authstack-ui');
const CLI = join(REPOS, 'authstack-cli');
const CLI_ENTRY = join(CLI, 'dist', 'index.js');
const DEMO = join(REPOS, 'authstack-demo', 'Demo.csproj');
const DEMO_DOCKER = join(REPOS, 'authstack-demo', 'docker');
const LOCAL = join(ROOT, '..', '_local');
const LICENSE = join(ROOT, 'LICENSE');
const SITE_LICENSE = join(REPOS, 'authstack-pages', 'www', 'content', 'LICENSE.md');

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

// The site shows LICENSE as it is, so the repo-root file stays the source and the site's copy is
// generated from it. `check` is for CI and for a quick look before committing the site.
function pagesSync()
{
    copyFileSync(LICENSE, SITE_LICENSE);
    console.log(`LICENSE -> ${SITE_LICENSE}`);
}

function pagesCheck()
{
    if (!existsSync(SITE_LICENSE)) throw new RunError(`Missing ${SITE_LICENSE} (run 'node run.mjs pages sync')`, 1);
    if (!readFileSync(LICENSE).equals(readFileSync(SITE_LICENSE)))
    {
        throw new RunError(`${SITE_LICENSE} differs from LICENSE (run 'node run.mjs pages sync')`, 1);
    }
    console.log('LICENSE copy is current');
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
    },
    all: {
        build: () => steps('build', [
            ['dotnet build', dotnet('build')],
            ['ui build', npm(UI, 'npm run build')],
            ['cli build', npm(CLI, 'npm run build')],
            ['demo build', demoBuild],
        ]),
        test: () => steps('test', [['dotnet test', dotnet('test')], ['ui test', npm(UI, 'npm test')]]),
    },
    dynamo: {
        start: () =>
        {
            exec('docker', ['compose', 'up', '-d'], { cwd: LOCAL });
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
