// A license key for trying AuthStack locally, signed with a keypair made for it.
//
// The portal signs the real keys, and its AuthStack signing key is not made yet. Until it is, a key
// has to come from somewhere else to see what one changes in the demo, and this is it: a keypair kept
// in var/ (gitignored), and a key signed with it in the portal's format, `<payload>.<signature>`, the
// payload's claims as JSON in Base64url and an Ed25519 signature over the payload's bytes.
//
// A build trusts only the public keys compiled into it, so the demo has to be built with this one:
// `demo dev` (run.mjs) does it whenever the keypair exists. Nothing signed here is trusted by a
// published package, which is built with the portal's key alone.
//
// Built-in modules only, like run.mjs.

import { createHash, createPrivateKey, generateKeyPairSync, sign } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { RunError } from './run-lib.mjs';

export const KEY_FILE = join(import.meta.dirname, '..', 'var', 'license-test-key.json');

// The major version the package's license check asks for (LicenseKeyVerifier.MajorVersion).
const LICENSE_MAJOR = 1;
const TIERS = ['community', 'professional', 'enterprise'];
const DAY_SECONDS = 86_400;

/**
 * The keypair, made on first use and kept in `var/`.
 *
 * @returns {{ privateKey: string, publicKey: string }} The private key as PKCS#8 PEM and the public
 *     key as 32 raw bytes in hex, the form a package build is given.
 */
function keypair()
{
    if (existsSync(KEY_FILE)) return JSON.parse(readFileSync(KEY_FILE, 'utf8'));

    const { privateKey, publicKey } = generateKeyPairSync('ed25519');
    const pair = {
        privateKey: privateKey.export({ format: 'pem', type: 'pkcs8' }),
        publicKey: publicKey.export({ format: 'der', type: 'spki' }).subarray(-32).toString('hex'),
    };
    mkdirSync(dirname(KEY_FILE), { recursive: true });
    writeFileSync(KEY_FILE, JSON.stringify(pair, null, 2) + '\n', { mode: 0o600 });
    return pair;
}

/**
 * The public key a build should trust to run with the keys made here, or undefined before any has been made.
 *
 * @returns {string | undefined} Hex, for `-p:AuthStackLicensePublicKeys=`.
 */
export function testPublicKey()
{
    return existsSync(KEY_FILE) ? keypair().publicKey : undefined;
}

/**
 * Signs a license key as the portal would. A Community key carries the date the clock ends it and the
 * major version it is issued for; a Professional or Enterprise key carries the end of its paid term and
 * no major version, and works on every build released by then, whatever the clock says.
 *
 * @param {string} tier `community`, `professional` or `enterprise`.
 * @param {number} days Days from now until a Community key stops working, or a paid key's term ends;
 *     negative for a key that already has.
 * @returns {string} The license key.
 */
export function makeKey(tier, days)
{
    if (!TIERS.includes(tier)) throw new RunError(`Unknown tier '${tier}'. Use ${TIERS.join(', ')}.`, 1);

    const { privateKey, publicKey } = keypair();
    const kid = createHash('sha256').update(Buffer.from(publicKey, 'hex')).digest('hex').slice(0, 16);
    const date = Math.floor(Date.now() / 1000) + Math.round(days * DAY_SECONDS);

    // The portal's order: product, fmt, tier, then v and exp or term, then kid, lno, kno.
    const claims = { product: 'authstack', fmt: 1, tier };
    Object.assign(claims, tier === 'community' ? { v: LICENSE_MAJOR, exp: date } : { term: date });
    Object.assign(claims, { kid, lno: 'L-TEST01', kno: 1 });

    const payload = Buffer.from(JSON.stringify(claims));
    const signature = sign(null, payload, createPrivateKey(privateKey));
    return `${payload.toString('base64url')}.${signature.toString('base64url')}`;
}

/**
 * `node run.mjs license key [tier] [--days <n> | --expired]`: prints a key, and how to use it.
 *
 * @param {string[]} args After `license key`.
 */
export function printKey(args)
{
    const daysAt = args.indexOf('--days');
    const daysValueAt = daysAt < 0 ? -1 : daysAt + 1;
    const tier = args.find((arg, at) => !arg.startsWith('--') && at !== daysValueAt) ?? 'community';

    let days = 365;
    if (daysAt >= 0)
    {
        days = Number(args[daysAt + 1]);
        if (!Number.isFinite(days)) throw new RunError('--days takes a number of days, such as --days 30.', 1);
    }
    if (args.includes('--expired')) days = -1;

    console.log(makeKey(tier, days));
    console.error(`
That is ${describe(tier, days)}.
Put it in the demo's appsettings.local.json, as "AuthStack": { "LicenseKey": "<the key>" },
or in the environment as AuthStack__LicenseKey, then start the demo with 'node run.mjs demo dev'.
That build trusts the keypair in var/, which no published package does.`);
}

/**
 * What a key made by `makeKey` does, in a line.
 *
 * @param {string} tier The key's tier.
 * @param {number} days As `makeKey` takes them.
 * @returns {string} The description.
 */
function describe(tier, days)
{
    if (tier === 'community')
    {
        return days < 0 ? 'a community key, already expired' : `a community key, good for ${days} days`;
    }

    // A local build is released the day it is built, so a term that ended before today doesn't cover it.
    const key = `${tier === 'enterprise' ? 'an' : 'a'} ${tier} key`;
    return days < 0
        ? `${key} whose term has ended: a build made today is released after it, and doesn't take it`
        : `${key} whose term ends in ${days} days: it works on every build released by then, whatever the clock says`;
}
