
import { apiModulesApiConstants } from "../constants/apiModules.constants";
import { requestMethods } from "../helpers";
export const apiModulesActions = {
  getModules,
  getModuleById,
  getEndpointsByFormId,
  getAttributes,
  getBody,
  addOrUpdateEndpoint,
  deleteEndpoint,
  getAttributeDetails,
  getAllEndpoints
};
function getModules(dispatch?: any) {
  return requestMethods.get(apiModulesApiConstants.GET_MODULES, dispatch);
}
function getModuleById(formId: number, dispatch?: any) {
  return requestMethods.get(apiModulesApiConstants.GET_MODULE_BY_ID(formId), dispatch);
}

function getEndpointsByFormId(formId: number, dispatch?: any) {
  return requestMethods.get(apiModulesApiConstants.GET_ENDPOINTS_BY_FORM_ID(formId), dispatch);
}

function getAttributes(endPointId: number, dispatch?: any) {
  return requestMethods.get(
    apiModulesApiConstants.GET_ENDPOINT_ATTRIBUTES(endPointId),
    dispatch
  );
}



function getBody(apiId: number, dispatch?: any) {
  return requestMethods.get(apiModulesApiConstants.GET_BODY(apiId), dispatch);
}

function addOrUpdateEndpoint(data: any, dispatch?: any) {
  return requestMethods.post(apiModulesApiConstants.ADD_OR_UPDATE_ENDPOINT, data, dispatch);
}

function deleteEndpoint(endPointId: number, dispatch?: any) {
  if (!endPointId) throw new Error("endPointId is required for delete endpoint");
  return requestMethods.del(apiModulesApiConstants.DELETE_ENDPOINT(endPointId), dispatch);
}

function getAttributeDetails(attributeId: number, dispatch?: any) {
  return requestMethods.get(
    apiModulesApiConstants.GET_ATTRIBUTE_DETAILS(attributeId),
    dispatch
  );
}

function getAllEndpoints(dispatch?: any) {
  return requestMethods.get(apiModulesApiConstants.GET_ALL_ENDPOINTS, dispatch);
}
