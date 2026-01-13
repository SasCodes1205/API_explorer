import { authConstants, authApiConstants } from "../constants/auth.constants";
import { requestMethods } from "../helpers/requestMethods";
import { jwtDecode } from "jwt-decode";
export const authActions = {
  postLogin,
  postLogout, 
};


//login
export function postLogin(username: string, password: string) {
  return async (dispatch: any) => {
    dispatch({ type: authConstants.POST_LOGIN_REQUEST });

    try {
      const data = await requestMethods.post(authApiConstants.POST_LOGIN, {
        username,
        password,
      });

      const decoded: any = jwtDecode(data.accessToken);
      const role = decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];

      const user = {
        ...data,
        role, 
      };

      dispatch({
        type: authConstants.POST_LOGIN_SUCCESS,
        payload: user,
      });

      localStorage.setItem("accessToken", data.accessToken);
      localStorage.setItem("refreshToken", data.refreshToken);
    } catch (err: any) {
      dispatch({
        type: authConstants.POST_LOGIN_ERROR,
        payload: err.message || "Login failed",
      });
      throw err;
    }
  };
}

// Logout
export function postLogout() {
  return async (dispatch: any) => {
    dispatch({ type: authConstants.POST_LOGOUT_REQUEST });

    try {
      
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");

      dispatch({ type: authConstants.POST_LOGOUT_SUCCESS });
    } catch (err: any) {
      dispatch({
        type: authConstants.POST_LOGOUT_ERROR,
        payload: err.message || "Logout failed",
      });
      throw err;
    }
  };
}

//TODO: register


//TODO: update profile
