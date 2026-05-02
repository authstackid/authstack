import { fixture, expect, html, elementUpdated } from '@open-wc/testing';
import { configureStore } from '@reduxjs/toolkit';
import '../../src/components/oauth-sign-in-button.js';
import '../../src/components/oauth-callback-handler.js';
import type { OAuthSignInButton } from '../../src/components/oauth-sign-in-button.js';
import type { OAuthCallbackHandler } from '../../src/components/oauth-callback-handler.js';
import { authReducer, configureAuth, exchangeNonce } from '../../src/store/auth-slice.js';

// ── <oauth-sign-in-button> ────────────────────────────────────────────────────

describe('<oauth-sign-in-button>', () =>
{
    it('renders a button element', async () =>
    {
        const el = await fixture<OAuthSignInButton>(html`
            <oauth-sign-in-button
                provider="google"
                label="Sign in with Google"
                api-base="https://api.example.com/api/v1/auth">
            </oauth-sign-in-button>
        `);
        const btn = el.querySelector('button');
        expect(btn).to.exist;
    });

    it('reflects the label attribute', async () =>
    {
        const el = await fixture<OAuthSignInButton>(html`
            <oauth-sign-in-button
                provider="google"
                label="Continue with Google"
                api-base="https://api.example.com/api/v1/auth">
            </oauth-sign-in-button>
        `);
        const label = el.querySelector('.oauth-sign-in-btn__label');
        expect(label?.textContent?.trim()).to.equal('Continue with Google');
    });

    it('disables the button when disabled attribute is set', async () =>
    {
        const el = await fixture<OAuthSignInButton>(html`
            <oauth-sign-in-button
                provider="google"
                label="Sign in"
                api-base="https://api.example.com/api/v1/auth"
                disabled>
            </oauth-sign-in-button>
        `);
        const btn = el.querySelector('button');
        expect(btn?.disabled).to.be.true;
    });

    it('shows loading state after click', async () =>
    {
        // Stub navigation to prevent actual redirect
        const origHref = Object.getOwnPropertyDescriptor(window.location, 'href');
        let navigatedTo = '';
        Object.defineProperty(window.location, 'href', {
            set: (v: string) => { navigatedTo = v; },
            configurable: true,
        });

        const el = await fixture<OAuthSignInButton>(html`
            <oauth-sign-in-button
                provider="google"
                label="Sign in"
                api-base="https://api.example.com/api/v1/auth">
            </oauth-sign-in-button>
        `);

        const btn = el.querySelector('button')!;
        btn.click();
        await elementUpdated(el);

        expect(el.loading).to.be.true;
        expect(navigatedTo).to.include('provider=google');

        // Restore
        if (origHref) Object.defineProperty(window.location, 'href', origHref);
    });

    it('does not navigate when api-base is missing', async () =>
    {
        let navigated = false;
        const origHref = Object.getOwnPropertyDescriptor(window.location, 'href');
        Object.defineProperty(window.location, 'href', {
            set: () => { navigated = true; },
            configurable: true,
        });

        const el = await fixture<OAuthSignInButton>(html`
            <oauth-sign-in-button provider="google" label="Sign in">
            </oauth-sign-in-button>
        `);
        el.querySelector('button')?.click();
        await elementUpdated(el);

        expect(navigated).to.be.false;

        if (origHref) Object.defineProperty(window.location, 'href', origHref);
    });
});

// ── <oauth-callback-handler> ──────────────────────────────────────────────────

describe('<oauth-callback-handler>', () =>
{
    function makeStore()
    {
        const store = configureStore({ reducer: { auth: authReducer } });
        store.dispatch(configureAuth('https://api.example.com/api/v1/auth'));
        return store;
    }

    function setHash(hash: string)
    {
        Object.defineProperty(window, 'location', {
            value: { ...window.location, hash, pathname: '/', search: '' },
            writable: true,
        });
    }

    it('strips the nonce from the URL before dispatching', async () =>
    {
        setHash('#nonce=test-nonce-123');
        let replacedWith = '';
        const origReplaceState = history.replaceState.bind(history);
        history.replaceState = (_s: unknown, _t: string, url: string) => { replacedWith = url; };

        // Stub fetch for /exchange
        const fetchMock = window.fetch;
        window.fetch = async () => new Response(
            JSON.stringify({ accessToken: 'at', refreshToken: 'rt' }),
            { status: 200 }
        );

        const store = makeStore();
        Object.defineProperty(window, 'location', {
            value: { ...window.location, replace: () => undefined },
            writable: true,
        });

        const el = await fixture<OAuthCallbackHandler>(html`
            <oauth-callback-handler
                .store=${store}
                redirect-to="/dashboard">
            </oauth-callback-handler>
        `);

        // Hash should have been stripped before any async work
        expect(replacedWith).to.not.include('nonce');

        history.replaceState = origReplaceState;
        window.fetch = fetchMock;
    });

    it('shows error state when no nonce is present', async () =>
    {
        setHash('');
        const store = makeStore();

        const el = await fixture<OAuthCallbackHandler>(html`
            <oauth-callback-handler
                .store=${store}
                redirect-to="/dashboard">
            </oauth-callback-handler>
        `);
        await elementUpdated(el);

        const errorEl = el.querySelector('.oauth-callback--error');
        expect(errorEl).to.exist;
    });

    it('shows error when exchange fails', async () =>
    {
        setHash('#nonce=bad-nonce');
        window.fetch = async () => new Response(
            JSON.stringify({ message: 'State token not found or expired.' }),
            { status: 404 }
        );

        const store = makeStore();
        const el = await fixture<OAuthCallbackHandler>(html`
            <oauth-callback-handler
                .store=${store}
                redirect-to="/dashboard">
            </oauth-callback-handler>
        `);
        await elementUpdated(el);

        const errorEl = el.querySelector('.oauth-callback--error');
        expect(errorEl).to.exist;
        expect(errorEl?.textContent).to.include('State token not found or expired.');
    });
});
