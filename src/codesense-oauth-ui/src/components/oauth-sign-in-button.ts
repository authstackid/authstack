import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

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
@customElement('oauth-sign-in-button')
export class OAuthSignInButton extends LitElement
{
    /** OAuth provider key, e.g. "google", "microsoft", "github". */
    @property({ type: String }) accessor provider: string = '';

    /** Button label text. */
    @property({ type: String }) accessor label: string = 'Sign in';

    /**
     * Base URL for the auth API, e.g. "https://api.example.com/api/v1/auth".
     * Set from a build-time constant — never from a URL parameter or user input.
     */
    @property({ type: String, attribute: 'api-base' }) accessor apiBase: string = '';

    /** Whether the button is in a loading state. Reflected automatically on click. */
    @property({ type: Boolean, reflect: true }) accessor loading: boolean = false;

    /** Explicitly disable the button independent of loading state. */
    @property({ type: Boolean, reflect: true }) accessor disabled: boolean = false;

    @state() private accessor _hasDefaultSlot: boolean = false;

    // Use Light DOM so relayout classes and global styles apply without any ceremony.
    override createRenderRoot(): HTMLElement
    {
        return this;
    }

    override connectedCallback(): void
    {
        super.connectedCallback();
        if (!this.apiBase)
        {
            console.warn('<oauth-sign-in-button>: "api-base" attribute is required. Set it from a build-time constant.');
        }
        if (!this.provider)
        {
            console.warn('<oauth-sign-in-button>: "provider" attribute is required.');
        }
    }

    private handleSlotChange(e: Event): void
    {
        const slot = e.target as HTMLSlotElement;
        this._hasDefaultSlot = slot.assignedNodes({ flatten: true }).length > 0;
    }

    private async handleClick(): Promise<void>
    {
        if (this.disabled || this.loading) return;
        if (!this.apiBase || !this.provider) return;

        this.loading = true;
        // Navigate the browser — not a fetch. The backend handles the redirect chain.
        window.location.href = `${this.apiBase}/login?provider=${encodeURIComponent(this.provider)}`;
        // Note: loading stays true — the page will navigate away. No need to reset.
    }

    override render()
    {
        const isDisabled = this.disabled || this.loading;

        return html`
            <button
                class=${classMap({
                    'oauth-sign-in-btn': true,
                    'oauth-sign-in-btn--loading': this.loading,
                    'oauth-sign-in-btn--disabled': isDisabled,
                })}
                ?disabled=${isDisabled}
                aria-busy=${this.loading ? 'true' : 'false'}
                aria-label=${this.loading ? 'Signing in…' : this.label}
                @click=${this.handleClick}>
                ${this._hasDefaultSlot
                    ? html`<slot @slotchange=${this.handleSlotChange}></slot>`
                    : html`
                        <span class="oauth-sign-in-btn__icon">
                            <slot name="icon"></slot>
                        </span>
                        ${this.loading
                            ? html`<span class="oauth-sign-in-btn__spinner" aria-hidden="true"></span>`
                            : nothing
                        }
                        <span class="oauth-sign-in-btn__label">${this.label}</span>
                    `
                }
            </button>
            <slot @slotchange=${this.handleSlotChange} style="display:none"></slot>
        `;
    }
}

declare global
{
    interface HTMLElementTagNameMap
    {
        'oauth-sign-in-button': OAuthSignInButton;
    }
}
