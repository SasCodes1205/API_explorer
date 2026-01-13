import { authConstants } from "../constants/auth.constants";

export interface AuthState {
  user?: any;
  loading: boolean;
  error?: string;
}

const initialState: AuthState = {
  user: undefined,
  loading: false,
  error: undefined
};

export function authReducer(state = initialState, action: any): AuthState {
  switch (action.type) {
    case authConstants.POST_LOGIN_REQUEST:
    case authConstants.POST_LOGOUT_REQUEST:
      return { ...state, loading: true, error: undefined };

    case authConstants.POST_LOGIN_SUCCESS:
      return { ...state, loading: false, user: action.payload, error: undefined };

    case authConstants.POST_LOGOUT_SUCCESS:
      return { ...state, loading: false, user: undefined, error: undefined };

    case authConstants.POST_LOGIN_ERROR:
    case authConstants.POST_LOGOUT_ERROR:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
}
