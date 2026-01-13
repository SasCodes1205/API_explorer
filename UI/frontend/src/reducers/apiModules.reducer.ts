import { apiModulesConstants } from "../constants/apiModules.constants";

export interface ApiModulesState {
  modulesList: any[];
  moduleInfo: any;
  endpointsList: any[];
  attributesList: any[];
  apiBody: any;
}

const initialState: ApiModulesState = {
  modulesList: [],
  moduleInfo: {},
  endpointsList: [],
  attributesList: [],
  apiBody: {},
};

export function apiModulesReducer(state = initialState, action: any) {
  switch (action.type) {
    // Module list by formId
    case apiModulesConstants.GET_MODULES_REQUEST:
      return { ...state, modulesList: [] };
    case apiModulesConstants.GET_MODULES_SUCCESS:
      console.log("Reducer storing modules:", action.payload);
      return { ...state, modulesList: action.payload ?? [] };
    case apiModulesConstants.GET_MODULES_ERROR:
      return { ...state, modulesList: [] };

    // module infor by moduleId
    case apiModulesConstants.GET_MODULE_INFO_REQUEST:
      return { ...state, moduleInfo: {} };
    case apiModulesConstants.GET_MODULE_INFO_SUCCESS:
      return { ...state, moduleInfo: action.payload ?? {} };
    case apiModulesConstants.GET_MODULE_INFO_ERROR:
      return { ...state, moduleInfo: {} };

    // getEndpointsByFormId
    case apiModulesConstants.GET_ENDPOINTS_BY_FORM_ID_REQUEST:
      return { ...state, endpointsList: [] };
    case apiModulesConstants.GET_ENDPOINTS_BY_FORM_ID_SUCCESS:
      return { ...state, endpointsList: action.payload ?? [] };
    case apiModulesConstants.GET_ENDPOINTS_BY_FORM_ID_ERROR:
      return { ...state, endpointsList: [] };

      // attributes of each endpoint
    case apiModulesConstants.GET_ATTRIBUTES_REQUEST:
      return { ...state, attributesList: [] };
    case apiModulesConstants.GET_ATTRIBUTES_SUCCESS:
      return {
        ...state,
        endpointsList: state.endpointsList.map(ep => {
          if (ep.endPointId === action.payload?.endPointId) {
            return { ...ep, attributes: action.payload?.attributes ?? [] };
          }
          return ep;
        }),
      };
    case apiModulesConstants.GET_ATTRIBUTES_ERROR:
      return { ...state, attributesList: [] };

    // body --to be implememnted
    case apiModulesConstants.GET_BODY_REQUEST:
      return { ...state, apiBody: {} };
    case apiModulesConstants.GET_BODY_SUCCESS:
      return { ...state, apiBody: action.payload ?? {} };
    case apiModulesConstants.GET_BODY_ERROR:
      return { ...state, apiBody: {} };


    // Add/Update endpoint
    case apiModulesConstants.ADD_OR_UPDATE_ENDPOINT_REQUEST:
      return { ...state, endpointsList:[...state.endpointsList] };
    case apiModulesConstants.ADD_OR_UPDATE_ENDPOINT_SUCCESS:
      return {
       ...state,
        endpointsList: [...state.endpointsList, action.payload],
      };

    case apiModulesConstants.ADD_OR_UPDATE_ENDPOINT_ERROR:
      return { ...state, endpointsList:[...state.endpointsList] };
      

    // Delete endpoint
    case apiModulesConstants.DELETE_ENDPOINT_REQUEST:
      return { ...state };
  case apiModulesConstants.DELETE_ENDPOINT_SUCCESS:
  return {
    ...state, endpointsList: state.endpointsList.filter(
      (e: any) => e.endPointId !== action.payload?.endPointId
    ),
  };

    case apiModulesConstants.DELETE_ENDPOINT_ERROR:
      return { ...state };
  // attribute details
  case apiModulesConstants.GET_ATTRIBUTE_DETAILS_SUCCESS:
  return {
    ...state,
    endpointsList: state.endpointsList.map(ep => ({
      ...ep,
      attributes: ep.attributes?.map(attr => {
        if (attr.attributeId === action.meta?.attributeId) {
          return { ...attr, attributeDetails: action.payload ?? [] };
        }
        return attr;
      })
    }))
  };
   
  //get all endpoints for admin dashboard
      case apiModulesConstants.GET_ALL_ENDPOINTS_SUCCESS:
        return{
          ...state,
          endpointsList: action.payload ?? []
        }
    default:
      return state;
  }
}
