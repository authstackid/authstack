import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type { Store, ThunkDispatch, UnknownAction } from '@reduxjs/toolkit';
import { exchangeNonce } from '../store/auth-slice.js';
import type { AuthState } from '../store/auth-slice.js';

type AppDispatch = ThunkDispatch<{ auth: AuthState }, unknown, UnknownAction>;
type AppStore = Store<{ auth: AuthState }> & { dispatch: AppDispatch };

/**
 * <oauth-callback-handler>
 *
 * A zero-UI element placed on the /#/auth/callback route.
 *
 * Security behaviour (in strict order):
 *   1. Reads `nonce` from window.location.hash.
 *   2. Immediately calls history.replaceState() to strip the nonce from the
 *      URL **before** dispatching — prevents any third-party script, navigation
 *      history, or referrer header from leaking the nonce.
 *   3. Dispatches exchangeNonce(nonce) via the provided store.
 *   4. Navigates to `redirect-to` on success, or sets error state on failure.
 *
 * @example
 * <oauth-callback-handler
 *   .store=${myStore}
 *   redirect-to="/dashboard">
 * </oauth-callback-handler>
 */
@customElement('oauth-callback-handler')
export class OAuthCallbackHandler extends LitElement
{
    /**
     * The Redux store. Must be set as a property (not an attribute).
     * Set this before the element connects to the DOM.
     */
    @property({ attribute: false }) accessor store: AppStore | null = null;

    /** Path to navigate to after a successful token exchange. */
    @property({ type: String, attribute: 'redirect-to' }) accessor redirectTo: string = '/';

    @state() private accessor _status: 'pending' | 'success' | 'error' = 'pending';
    @state() private accessor _error: string | null = null;

    override createRenderRoot(): HTMLElement
    {
        return this;
    }

    override async connectedCallback(): Promise<void>
    {
        super.connectedCallback();
        await this.handleCallback();
    }

    private async handleCallback(): Promise<void>
    {
        // Step 1: extract nonce from hash.
        // The hash may be a bare query string (#nonce=xxx) or a hash-routed path
        // with a query string (e.g. #/auth/callback?nonce=xxx). In the latter case
        // URLSearchParams would treat "/auth/callback?nonce" as the key, so we
        // extract only the part after the first "?" when a path prefix is present.
        const hashContent = window.location.hash.slice(1);
        const queryStart = hashContent.indexOf('?');
        const params = new URLSearchParams(queryStart >= 0 ? hashContent.slice(queryStart + 1) : hashContent);
        const nonce = params.get('nonce');

        // Step 2: strip the nonce from the URL immediately — before any async work
        // This must happen synchronously before the first await.
        if (window.location.hash)
        {
            history.replaceState(null, '', window.location.pathname + window.location.search);
        }

        if (!nonce)
        {
            this._status = 'error';
            this._error = 'No authentication nonce found in URL.';
            return;
        }

        if (!this.store)
        {
            this._status = 'error';
            this._error = 'OAuth callback handler: store property is required.';
            console.error('<oauth-callback-handler>: "store" property must be set.');
            return;
        }

        // Step 3: exchange the nonce for tokens
        const action = await this.store.dispatch(exchangeNonce(nonce));

        if (exchangeNonce.fulfilled.match(action))
        {
            this._status = 'success';
            // Step 4: navigate away.
            // Use history.pushState for hash-based redirects (e.g. "/#") to avoid
            // a full page reload that would wipe in-memory auth state.
            if (this.redirectTo.startsWith('#') || this.redirectTo.startsWith('/#'))
            {
                history.pushState(null, '', this.redirectTo);
                window.dispatchEvent(new HashChangeEvent('hashchange'));
            }
            else
            {
                window.location.replace(this.redirectTo);
            }
        }
        else
        {
            this._status = 'error';
            this._error = (action.payload as string | undefined) ?? 'Authentication failed. Please try again.';
        }
    }

    override render()
    {
        if (this._status === 'pending')
        {
            return html`
                <div class="oauth-callback oauth-callback--pending" aria-live="polite" aria-busy="true">
                    <slot name="pending">
                        <span>Completing sign in…</span>
                    </slot>
                </div>
            `;
        }

        if (this._status === 'error')
        {
            return html`
                <div class="oauth-callback oauth-callback--error" role="alert">
                    <slot name="error">
                        <span>${this._error}</span>
                    </slot>
                </div>
            `;
        }

        // success: page is navigating away, render nothing
        return nothing;
    }
}

declare global
{
    interface HTMLElementTagNameMap
    {
        'oauth-callback-handler': OAuthCallbackHandler;
    }
}
