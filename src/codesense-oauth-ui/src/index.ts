// Components
export { OAuthSignInButton } from './components/oauth-sign-in-button.js';
export { OAuthCallbackHandler } from './components/oauth-callback-handler.js';

// Store — slice, reducer, actions, thunks, selectors
export {
    authReducer,
    authSlice,
    configureAuth,
    clearAuth,
    setTokens,
    exchangeNonce,
    refreshTokens,
    logout,
    selectAccessToken,
    selectRefreshToken,
    selectAuthStatus,
    selectIsAuthenticated,
    selectAuthError,
} from './store/auth-slice.js';
export type { AuthState, TokenPair } from './store/auth-slice.js';

// Base query factory
export { createAuthenticatedBaseQuery } from './store/base-query.js';
