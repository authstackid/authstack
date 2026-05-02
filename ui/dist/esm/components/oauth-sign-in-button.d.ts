import { LitElement } from 'lit';
/**
 * <oauth-sign-in-button>
 *
 * A Light DOM button that initiates an OAuth sign-in flow by navigating
 * the browser to `{api-base}/login?provider={provider}`.
 *
 * Theming is entirely via CSS custom properties on the element:
 *   --oauth-btn-bg, --oauth-btn-color, --oauth-btn-border,
 *   --oauth-btn-border-radius, --oauth-btn-padding, --oauth-btn-height,
 *   --oauth-btn-font-size, --oauth-btn-gap, --oauth-btn-hover-bg,
 *   --oauth-btn-active-bg, --oauth-btn-disabled-opacity, --oauth-btn-loading-color
 *
 * Slots:
 *   icon — provider logo element
 *   (default) — fully custom button content (replaces icon+label layout)
 *
 * @example
 * <oauth-sign-in-button
 *   provider="google"
 *   label="Sign in with Google"
 *   api-base="https://api.example.com/api/v1/auth">
 *   <svg slot="icon">…</svg>
 * </oauth-sign-in-button>
 */
export declare class OAuthSignInButton extends LitElement {
    /** OAuth provider key, e.g. "google", "microsoft", "github". */
    accessor provider: string;
    /** Button label text. */
    accessor label: string;
    /**
     * Base URL for the auth API, e.g. "https://api.example.com/api/v1/auth".
     * Set from a build-time constant — never from a URL parameter or user input.
     */
    accessor apiBase: string;
    /** Whether the button is in a loading state. Reflected automatically on click. */
    accessor loading: boolean;
    /** Explicitly disable the button independent of loading state. */
    accessor disabled: boolean;
    private accessor _hasDefaultSlot;
    createRenderRoot(): HTMLElement;
    connectedCallback(): void;
    private handleSlotChange;
    private handleClick;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'oauth-sign-in-button': OAuthSignInButton;
    }
}
//# sourceMappingURL=oauth-sign-in-button.d.ts.map