import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query';
import type { Store, ThunkDispatch, UnknownAction } from '@reduxjs/toolkit';
import type { AuthState } from './auth-slice.js';
type AppDispatch = ThunkDispatch<{
    auth: AuthState;
}, unknown, UnknownAction>;
type AppStore = Store<{
    auth: AuthState;
}> & {
    dispatch: AppDispatch;
};
/**
 * Creates an RTK Query baseQuery that:
 * 1. Injects the current access token as a Bearer header.
 * 2. On 401, acquires a refresh mutex (prevents concurrent refresh races),
 *    calls /refresh once, retries the original request with the new token.
 * 3. If refresh fails, dispatches logout() and returns the 401 error.
 *
 * @param apiBase  Base URL for your API (NOT the auth prefix — this is the API
 *                 the consumer is querying, e.g. "https://api.example.com").
 * @param store    The Redux store instance.
 */
export declare function createAuthenticatedBaseQuery(apiBase: string, store: AppStore): BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError>;
export {};
//# sourceMappingURL=base-query.d.ts.map