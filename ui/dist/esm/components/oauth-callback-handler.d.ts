import { LitElement, nothing } from 'lit';
import type { Store, ThunkDispatch, UnknownAction } from '@reduxjs/toolkit';
import type { AuthState } from '../store/auth-slice.js';
type AppDispatch = ThunkDispatch<{
    auth: AuthState;
}, unknown, UnknownAction>;
type AppStore = Store<{
    auth: AuthState;
}> & {
    dispatch: AppDispatch;
};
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
export declare class OAuthCallbackHandler extends LitElement {
    /**
     * The Redux store. Must be set as a property (not an attribute).
     * Set this before the element connects to the DOM.
     */
    accessor store: AppStore | null;
    /** Path to navigate to after a successful token exchange. */
    accessor redirectTo: string;
    private accessor _status;
    private accessor _error;
    createRenderRoot(): HTMLElement;
    connectedCallback(): Promise<void>;
    private handleCallback;
    render(): import("lit-html").TemplateResult<1> | typeof nothing;
}
declare global {
    interface HTMLElementTagNameMap {
        'oauth-callback-handler': OAuthCallbackHandler;
    }
}
export {};
//# sourceMappingURL=oauth-callback-handler.d.ts.map