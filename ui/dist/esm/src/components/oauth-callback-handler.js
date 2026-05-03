import { __decorate, __classPrivateFieldGet, __classPrivateFieldSet } from '../../node_modules/tslib/tslib.es6.js';
import { LitElement, html, nothing } from 'lit';
import { property, state, customElement } from 'lit/decorators.js';
import { exchangeNonce } from '../store/auth-slice.js';

var _OAuthCallbackHandler_store_accessor_storage, _OAuthCallbackHandler_redirectTo_accessor_storage, _OAuthCallbackHandler__status_accessor_storage, _OAuthCallbackHandler__error_accessor_storage;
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
let OAuthCallbackHandler = class OAuthCallbackHandler extends LitElement {
    constructor() {
        super(...arguments);
        _OAuthCallbackHandler_store_accessor_storage.set(this, null);
        _OAuthCallbackHandler_redirectTo_accessor_storage.set(this, '/');
        _OAuthCallbackHandler__status_accessor_storage.set(this, 'pending');
        _OAuthCallbackHandler__error_accessor_storage.set(this, null);
    }
    /**
     * The Redux store. Must be set as a property (not an attribute).
     * Set this before the element connects to the DOM.
     */
    get store() { return __classPrivateFieldGet(this, _OAuthCallbackHandler_store_accessor_storage, "f"); }
    set store(value) { __classPrivateFieldSet(this, _OAuthCallbackHandler_store_accessor_storage, value, "f"); }
    /** Path to navigate to after a successful token exchange. */
    get redirectTo() { return __classPrivateFieldGet(this, _OAuthCallbackHandler_redirectTo_accessor_storage, "f"); }
    set redirectTo(value) { __classPrivateFieldSet(this, _OAuthCallbackHandler_redirectTo_accessor_storage, value, "f"); }
    get _status() { return __classPrivateFieldGet(this, _OAuthCallbackHandler__status_accessor_storage, "f"); }
    set _status(value) { __classPrivateFieldSet(this, _OAuthCallbackHandler__status_accessor_storage, value, "f"); }
    get _error() { return __classPrivateFieldGet(this, _OAuthCallbackHandler__error_accessor_storage, "f"); }
    set _error(value) { __classPrivateFieldSet(this, _OAuthCallbackHandler__error_accessor_storage, value, "f"); }
    createRenderRoot() {
        return this;
    }
    async connectedCallback() {
        super.connectedCallback();
        await this.handleCallback();
    }
    async handleCallback() {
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
        if (window.location.hash) {
            history.replaceState(null, '', window.location.pathname + window.location.search);
        }
        if (!nonce) {
            this._status = 'error';
            this._error = 'No authentication nonce found in URL.';
            return;
        }
        if (!this.store) {
            this._status = 'error';
            this._error = 'OAuth callback handler: store property is required.';
            console.error('<oauth-callback-handler>: "store" property must be set.');
            return;
        }
        // Step 3: exchange the nonce for tokens
        const action = await this.store.dispatch(exchangeNonce(nonce));
        if (exchangeNonce.fulfilled.match(action)) {
            this._status = 'success';
            // Step 4: navigate away.
            // Use history.pushState for hash-based redirects (e.g. "/#") to avoid
            // a full page reload that would wipe in-memory auth state.
            if (this.redirectTo.startsWith('#') || this.redirectTo.startsWith('/#')) {
                history.pushState(null, '', this.redirectTo);
                window.dispatchEvent(new HashChangeEvent('hashchange'));
            }
            else {
                window.location.replace(this.redirectTo);
            }
        }
        else {
            this._status = 'error';
            this._error = action.payload ?? 'Authentication failed. Please try again.';
        }
    }
    render() {
        if (this._status === 'pending') {
            return html `
                <div class="oauth-callback oauth-callback--pending" aria-live="polite" aria-busy="true">
                    <slot name="pending">
                        <span>Completing sign in…</span>
                    </slot>
                </div>
            `;
        }
        if (this._status === 'error') {
            return html `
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
};
_OAuthCallbackHandler_store_accessor_storage = new WeakMap();
_OAuthCallbackHandler_redirectTo_accessor_storage = new WeakMap();
_OAuthCallbackHandler__status_accessor_storage = new WeakMap();
_OAuthCallbackHandler__error_accessor_storage = new WeakMap();
__decorate([
    property({ attribute: false })
], OAuthCallbackHandler.prototype, "store", null);
__decorate([
    property({ type: String, attribute: 'redirect-to' })
], OAuthCallbackHandler.prototype, "redirectTo", null);
__decorate([
    state()
], OAuthCallbackHandler.prototype, "_status", null);
__decorate([
    state()
], OAuthCallbackHandler.prototype, "_error", null);
OAuthCallbackHandler = __decorate([
    customElement('oauth-callback-handler')
], OAuthCallbackHandler);

export { OAuthCallbackHandler };
//# sourceMappingURL=oauth-callback-handler.js.map
