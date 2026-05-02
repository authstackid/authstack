import type { PayloadAction } from '@reduxjs/toolkit';
export interface AuthState {
    status: 'idle' | 'pending' | 'authenticated' | 'error';
    accessToken: string | null;
    refreshToken: string | null;
    error: string | null;
    /** Internal: base URL for all auth API calls, set once via configureAuth(). */
    _apiBase: string;
}
export interface TokenPair {
    accessToken: string;
    refreshToken: string;
}
/**
 * Exchanges a one-time nonce (from the /#/auth/callback URL hash) for tokens.
 * Calls GET {apiBase}/exchange?state=<nonce>.
 */
export declare const exchangeNonce: import("@reduxjs/toolkit").AsyncThunk<TokenPair, string, {
    state: {
        auth: AuthState;
    };
    dispatch?: import("redux-thunk").ThunkDispatch<unknown, unknown, import("redux").UnknownAction> | undefined;
    extra?: unknown;
    rejectValue?: unknown;
    serializedErrorType?: unknown;
    pendingMeta?: unknown;
    fulfilledMeta?: unknown;
    rejectedMeta?: unknown;
}>;
/**
 * Rotates the refresh token. Calls POST {apiBase}/refresh.
 * Returns the new token pair on success.
 */
export declare const refreshTokens: import("@reduxjs/toolkit").AsyncThunk<TokenPair, void, {
    state: {
        auth: AuthState;
    };
    dispatch?: import("redux-thunk").ThunkDispatch<unknown, unknown, import("redux").UnknownAction> | undefined;
    extra?: unknown;
    rejectValue?: unknown;
    serializedErrorType?: unknown;
    pendingMeta?: unknown;
    fulfilledMeta?: unknown;
    rejectedMeta?: unknown;
}>;
/**
 * Revokes the current session. Calls POST {apiBase}/logout.
 * Always clears local state regardless of server response.
 */
export declare const logout: import("@reduxjs/toolkit").AsyncThunk<void, void, {
    state: {
        auth: AuthState;
    };
    dispatch?: import("redux-thunk").ThunkDispatch<unknown, unknown, import("redux").UnknownAction> | undefined;
    extra?: unknown;
    rejectValue?: unknown;
    serializedErrorType?: unknown;
    pendingMeta?: unknown;
    fulfilledMeta?: unknown;
    rejectedMeta?: unknown;
}>;
export declare const authSlice: import("@reduxjs/toolkit").Slice<AuthState, {
    /** Sets the API base URL. Call once during store setup. */
    configureAuth(state: {
        status: "idle" | "pending" | "authenticated" | "error";
        accessToken: string | null;
        refreshToken: string | null;
        error: string | null;
        _apiBase: string;
    }, action: PayloadAction<string>): void;
    /** Clears auth state without a network call. */
    clearAuth(state: {
        status: "idle" | "pending" | "authenticated" | "error";
        accessToken: string | null;
        refreshToken: string | null;
        error: string | null;
        _apiBase: string;
    }): void;
    /** Updates tokens directly (e.g. after re-auth in base query). */
    setTokens(state: {
        status: "idle" | "pending" | "authenticated" | "error";
        accessToken: string | null;
        refreshToken: string | null;
        error: string | null;
        _apiBase: string;
    }, action: PayloadAction<TokenPair>): void;
}, "auth", "auth", import("@reduxjs/toolkit").SliceSelectors<AuthState>>;
export declare const configureAuth: import("@reduxjs/toolkit").ActionCreatorWithPayload<string, "auth/configureAuth">, clearAuth: import("@reduxjs/toolkit").ActionCreatorWithoutPayload<"auth/clearAuth">, setTokens: import("@reduxjs/toolkit").ActionCreatorWithPayload<TokenPair, "auth/setTokens">;
export declare const authReducer: import("redux").Reducer<AuthState>;
export declare const selectAccessToken: (state: {
    auth: AuthState;
}) => string | null;
export declare const selectRefreshToken: (state: {
    auth: AuthState;
}) => string | null;
export declare const selectAuthStatus: (state: {
    auth: AuthState;
}) => AuthState["status"];
export declare const selectIsAuthenticated: (state: {
    auth: AuthState;
}) => boolean;
export declare const selectAuthError: (state: {
    auth: AuthState;
}) => string | null;
//# sourceMappingURL=auth-slice.d.ts.map