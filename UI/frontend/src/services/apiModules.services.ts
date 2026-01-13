import { apiModulesConstants } from "../constants/apiModules.constants";
import { apiModulesActions } from "../actions/apiModules.actions";
import { commonActions } from "../actions/common.actions";

// modules
function getModulesRequest() { return { type: apiModulesConstants.GET_MODULES_REQUEST }; }
function getModulesSuccess(data: any[], message: string) {
  console.log("getModulesSuccess payload:", data);
  return { type: apiModulesConstants.GET_MODULES_SUCCESS, payload: data, message };
}
function getModulesError(message: string) { return { type: apiModulesConstants.GET_MODULES_ERROR, message }; }

export const fetchModules = () => async (dispatch: any) => {
  dispatch(commonActions.showLoader("Processing", "Fetching Modules...", "Please wait"));
  dispatch(getModulesRequest());
  try {
    const response: any = await apiModulesActions.getModules(dispatch);
    const modules = response?.data ?? response;
    console.log("RAW API response:", response);
    if (!modules || modules.length === 0) {
  dispatch(getModulesError("No modules found"));
  } else {
    dispatch(getModulesSuccess(modules, "Modules fetched successfully"));
  }
  } catch (err: any) {
    dispatch(getModulesError(err.message));
  } finally {
    dispatch(commonActions.hideLoader());
  }
};

// module info
function getModuleInfoRequest() { return { type: apiModulesConstants.GET_MODULE_INFO_REQUEST }; }
function getModuleInfoSuccess(data: any, message: string) { return { type: apiModulesConstants.GET_MODULE_INFO_SUCCESS, payload: data, message }; }
function getModuleInfoError(message: string) { return { type: apiModulesConstants.GET_MODULE_INFO_ERROR, message }; }

export const fetchModuleInfo = (moduleId: number) => async (dispatch: any) => {
  dispatch(commonActions.showLoader("Processing", "Fetching Module Info...", "Please wait"));
  dispatch(getModuleInfoRequest());
  try {
    const response: any = await apiModulesActions.getModuleById(moduleId, dispatch);
    if (!response) {
      dispatch(getModuleInfoError("Module info not found"));
    } else {
      dispatch(getModuleInfoSuccess(response, "Module info fetched successfully"));
    }
  } catch (err: any) {
    dispatch(getModuleInfoError(err.message));
  } finally {
    dispatch(commonActions.hideLoader());
  }
};

// endpoints
function getEndpointsByFormIdRequest() { return { type: apiModulesConstants.GET_ENDPOINTS_BY_FORM_ID_REQUEST }; }
function getEndpointsByFormIdSuccess(data: any[], message: string) { return { type: apiModulesConstants.GET_ENDPOINTS_BY_FORM_ID_SUCCESS, payload: data, message }; }
function getEndpointsByFormIdError(message: string) { return { type: apiModulesConstants.GET_ENDPOINTS_BY_FORM_ID_ERROR, message }; }

export const fetchEndpointsByFormId = (formId: number) => async (dispatch: any) => {
  dispatch(commonActions.showLoader("Processing", "Fetching Endpoints...", "Please wait"));
  dispatch(getEndpointsByFormIdRequest());
  try {
    const response: any = await apiModulesActions.getEndpointsByFormId(formId, dispatch);
    if (!response?.data || response.data.length === 0) {
      dispatch(getEndpointsByFormIdError("No endpoints found"));
    } else {
      dispatch(getEndpointsByFormIdSuccess(response.data, response.message ?? "Endpoints fetched successfully"));
    }
  } catch (err: any) {
    dispatch(getEndpointsByFormIdError(err.message));
  } finally {
    dispatch(commonActions.hideLoader());
  }
};

// attributes
function getAttributesRequest() { return { type: apiModulesConstants.GET_ATTRIBUTES_REQUEST }; }
function getAttributesSuccess(data: any[], message: string) { return { type: apiModulesConstants.GET_ATTRIBUTES_SUCCESS, payload: data, message }; }
function getAttributesError(message: string) { return { type: apiModulesConstants.GET_ATTRIBUTES_ERROR, message }; }

export const fetchAttributes = (endPointId: number) => async (dispatch: any) => {
  dispatch(commonActions.showLoader("Processing", "Fetching Attributes...", "Please wait"));
  dispatch(getAttributesRequest());
  try {
    const response: any = await apiModulesActions.getAttributes(endPointId, dispatch);
    if (!response?.data) {
      dispatch(getAttributesError("No attributes found"));
   } else {
      dispatch(getAttributesSuccess(response.data, response.message ?? "Attributes fetched successfully"));
}

  } catch (err: any) {
    dispatch(getAttributesError(err.message));
  } finally {
    dispatch(commonActions.hideLoader());
  }
};

// body 
function getBodyRequest() { return { type: apiModulesConstants.GET_BODY_REQUEST }; }
function getBodySuccess(data: any, message: string) { return { type: apiModulesConstants.GET_BODY_SUCCESS, payload: data, message }; }
function getBodyError(message: string) { return { type: apiModulesConstants.GET_BODY_ERROR, message }; }

export const fetchBody = (apiId: number) => async (dispatch: any) => {
  dispatch(commonActions.showLoader("Processing", "Fetching API Body...", "Please wait"));
  dispatch(getBodyRequest());
  try {
    const response: any = await apiModulesActions.getBody(apiId, dispatch);
    if (!response) {
      dispatch(getBodyError("Body not found"));
    } else {
      dispatch(getBodySuccess(response, "Body fetched successfully"));
    }
  } catch (err: any) {
    dispatch(getBodyError(err.message));
  } finally {
    dispatch(commonActions.hideLoader());
  }
};

// Add or Update Endpoint
function addOrUpdateEndpointRequest() { return { type: apiModulesConstants.ADD_OR_UPDATE_ENDPOINT_REQUEST }; }
function addOrUpdateEndpointSuccess(data: any, message: string) { return { type: apiModulesConstants.ADD_OR_UPDATE_ENDPOINT_SUCCESS, payload: data, message }; }
function addOrUpdateEndpointError(message: string) { return { type: apiModulesConstants.ADD_OR_UPDATE_ENDPOINT_ERROR, message }; }


export const addOrUpdateEndpoint = (data: any) => async (dispatch: any) => {
  dispatch(commonActions.showLoader("Processing", "Adding/Updating Endpoint...", "Please wait"));
  dispatch(addOrUpdateEndpointRequest());
  try {
    const response: any = await apiModulesActions.addOrUpdateEndpoint(data, dispatch);
    if (!response?.data) {
      dispatch(addOrUpdateEndpointError("Failed to add/update endpoint"));
    } else {
      dispatch(addOrUpdateEndpointSuccess(response.data, "Endpoint added/updated successfully"));
    }
  } catch (err: any) {
    dispatch(addOrUpdateEndpointError(err.message));
  } finally {
    dispatch(commonActions.hideLoader());
  }
};

// delete endpoint
export const deleteEndpoint = (endPointId: number) => async (dispatch: any) => {
  dispatch(commonActions.showLoader("Processing", "Deleting Endpoint...", "Please wait"));
  dispatch({ type: apiModulesConstants.DELETE_ENDPOINT_REQUEST });
  try {
    const response: any = await apiModulesActions.deleteEndpoint(endPointId, dispatch);
    if (!response?.data) {
      dispatch({ type: apiModulesConstants.DELETE_ENDPOINT_ERROR, message: "Failed to delete endpoint" });
    } else {
      dispatch({ type: apiModulesConstants.DELETE_ENDPOINT_SUCCESS, payload: response.data, message: "Endpoint deleted successfully" });
    }
  } catch (err: any) {
    dispatch({ type: apiModulesConstants.DELETE_ENDPOINT_ERROR, message: err.message });
  } finally {
    dispatch(commonActions.hideLoader());
  }
};

// Show all endpoints for admin dashboard
function allEndpointsRequest() { return { type: apiModulesConstants.GET_ALL_ENDPOINTS_REQUEST }; }
function allEndpointsSuccess(data: any[], message: string) { return { type: apiModulesConstants.GET_ALL_ENDPOINTS_SUCCESS, payload: data, message }; }
function allEndpointsError(message: string) { return { type: apiModulesConstants.GET_ALL_ENDPOINTS_ERROR, message }; }

export const fetchAllEndpoints = () => async (dispatch: any) => {
  dispatch(commonActions.showLoader("Processing", "Fetching All Endpoints...", "Please wait"));
  dispatch({ type: apiModulesConstants.GET_ALL_ENDPOINTS_REQUEST });
  try {
    const response: any = await apiModulesActions.getAllEndpoints(dispatch);
    if (!response?.data || response.data.length === 0) {
      dispatch({ type: apiModulesConstants.GET_ALL_ENDPOINTS_ERROR, message: "No endpoints found" });
    } else {
      dispatch({ type: apiModulesConstants.GET_ALL_ENDPOINTS_SUCCESS, payload: response.data, message: "All endpoints fetched successfully" });
    }
  } catch (err: any) {
    dispatch({ type: apiModulesConstants.GET_ALL_ENDPOINTS_ERROR, message: err.message });
  } finally {
    dispatch(commonActions.hideLoader());
  }
};

export const apiModulesServicesActions = {
  getModulesRequest,
  getModulesSuccess,
  getModulesError,

  getModuleInfoRequest,
  getModuleInfoSuccess,
  getModuleInfoError,

  getEndpointsByFormIdRequest,
  getEndpointsByFormIdSuccess,
  getEndpointsByFormIdError,

  getAttributesRequest,
  getAttributesSuccess,
  getAttributesError,

  getBodyRequest,
  getBodySuccess,
  getBodyError,

  addOrUpdateEndpointRequest,
  addOrUpdateEndpointSuccess,
  addOrUpdateEndpointError,

  allEndpointsRequest,
  allEndpointsSuccess,
  allEndpointsError,

  fetchModules,
  fetchModuleInfo,
  fetchEndpointsByFormId,
  fetchAttributes,
  fetchBody,
  addOrUpdateEndpoint,
  deleteEndpoint,
  fetchAllEndpoints
};
