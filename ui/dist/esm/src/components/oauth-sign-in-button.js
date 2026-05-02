import { __decorate, __classPrivateFieldGet, __classPrivateFieldSet } from '../../node_modules/tslib/tslib.es6.js';
import { LitElement, html, nothing } from 'lit';
import { property, state, customElement } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

var _OAuthSignInButton_provider_accessor_storage, _OAuthSignInButton_label_accessor_storage, _OAuthSignInButton_apiBase_accessor_storage, _OAuthSignInButton_loading_accessor_storage, _OAuthSignInButton_disabled_accessor_storage, _OAuthSignInButton__hasDefaultSlot_accessor_storage;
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
let OAuthSignInButton = class OAuthSignInButton extends LitElement {
    constructor() {
        super(...arguments);
        _OAuthSignInButton_provider_accessor_storage.set(this, '');
        _OAuthSignInButton_label_accessor_storage.set(this, 'Sign in');
        _OAuthSignInButton_apiBase_accessor_storage.set(this, '');
        _OAuthSignInButton_loading_accessor_storage.set(this, false);
        _OAuthSignInButton_disabled_accessor_storage.set(this, false);
        _OAuthSignInButton__hasDefaultSlot_accessor_storage.set(this, false);
    }
    /** OAuth provider key, e.g. "google", "microsoft", "github". */
    get provider() { return __classPrivateFieldGet(this, _OAuthSignInButton_provider_accessor_storage, "f"); }
    set provider(value) { __classPrivateFieldSet(this, _OAuthSignInButton_provider_accessor_storage, value, "f"); }
    /** Button label text. */
    get label() { return __classPrivateFieldGet(this, _OAuthSignInButton_label_accessor_storage, "f"); }
    set label(value) { __classPrivateFieldSet(this, _OAuthSignInButton_label_accessor_storage, value, "f"); }
    /**
     * Base URL for the auth API, e.g. "https://api.example.com/api/v1/auth".
     * Set from a build-time constant — never from a URL parameter or user input.
     */
    get apiBase() { return __classPrivateFieldGet(this, _OAuthSignInButton_apiBase_accessor_storage, "f"); }
    set apiBase(value) { __classPrivateFieldSet(this, _OAuthSignInButton_apiBase_accessor_storage, value, "f"); }
    /** Whether the button is in a loading state. Reflected automatically on click. */
    get loading() { return __classPrivateFieldGet(this, _OAuthSignInButton_loading_accessor_storage, "f"); }
    set loading(value) { __classPrivateFieldSet(this, _OAuthSignInButton_loading_accessor_storage, value, "f"); }
    /** Explicitly disable the button independent of loading state. */
    get disabled() { return __classPrivateFieldGet(this, _OAuthSignInButton_disabled_accessor_storage, "f"); }
    set disabled(value) { __classPrivateFieldSet(this, _OAuthSignInButton_disabled_accessor_storage, value, "f"); }
    get _hasDefaultSlot() { return __classPrivateFieldGet(this, _OAuthSignInButton__hasDefaultSlot_accessor_storage, "f"); }
    set _hasDefaultSlot(value) { __classPrivateFieldSet(this, _OAuthSignInButton__hasDefaultSlot_accessor_storage, value, "f"); }
    // Use Light DOM so relayout classes and global styles apply without any ceremony.
    createRenderRoot() {
        return this;
    }
    connectedCallback() {
        super.connectedCallback();
        if (!this.apiBase) {
            console.warn('<oauth-sign-in-button>: "api-base" attribute is required. Set it from a build-time constant.');
        }
        if (!this.provider) {
            console.warn('<oauth-sign-in-button>: "provider" attribute is required.');
        }
    }
    handleSlotChange(e) {
        const slot = e.target;
        this._hasDefaultSlot = slot.assignedNodes({ flatten: true }).length > 0;
    }
    async handleClick() {
        if (this.disabled || this.loading)
            return;
        if (!this.apiBase || !this.provider)
            return;
        this.loading = true;
        // Navigate the browser — not a fetch. The backend handles the redirect chain.
        window.location.href = `${this.apiBase}/login?provider=${encodeURIComponent(this.provider)}`;
        // Note: loading stays true — the page will navigate away. No need to reset.
    }
    render() {
        const isDisabled = this.disabled || this.loading;
        return html `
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
            ? html `<slot @slotchange=${this.handleSlotChange}></slot>`
            : html `
                        <span class="oauth-sign-in-btn__icon">
                            <slot name="icon"></slot>
                        </span>
                        ${this.loading
                ? html `<span class="oauth-sign-in-btn__spinner" aria-hidden="true"></span>`
                : nothing}
                        <span class="oauth-sign-in-btn__label">${this.label}</span>
                    `}
            </button>
            <slot @slotchange=${this.handleSlotChange} style="display:none"></slot>
        `;
    }
};
_OAuthSignInButton_provider_accessor_storage = new WeakMap();
_OAuthSignInButton_label_accessor_storage = new WeakMap();
_OAuthSignInButton_apiBase_accessor_storage = new WeakMap();
_OAuthSignInButton_loading_accessor_storage = new WeakMap();
_OAuthSignInButton_disabled_accessor_storage = new WeakMap();
_OAuthSignInButton__hasDefaultSlot_accessor_storage = new WeakMap();
__decorate([
    property({ type: String })
], OAuthSignInButton.prototype, "provider", null);
__decorate([
    property({ type: String })
], OAuthSignInButton.prototype, "label", null);
__decorate([
    property({ type: String, attribute: 'api-base' })
], OAuthSignInButton.prototype, "apiBase", null);
__decorate([
    property({ type: Boolean, reflect: true })
], OAuthSignInButton.prototype, "loading", null);
__decorate([
    property({ type: Boolean, reflect: true })
], OAuthSignInButton.prototype, "disabled", null);
__decorate([
    state()
], OAuthSignInButton.prototype, "_hasDefaultSlot", null);
OAuthSignInButton = __decorate([
    customElement('oauth-sign-in-button')
], OAuthSignInButton);

export { OAuthSignInButton };
//# sourceMappingURL=oauth-sign-in-button.js.map
