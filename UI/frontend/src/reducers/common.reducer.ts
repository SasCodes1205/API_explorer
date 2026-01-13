import {
  commonConstants
} from '../constants/common.constants';

export interface CommonState {
  formObject: {
    data: {};
  };
  byPageObject: {
    TotalRows: 0;
    Columns: [];
    Data: [];
  };
  listValuesDataObject: {
    [key: string]: {
      Data: any[];
      TotalRows: number;
    };
  };
  errorObject: {
    showMessage: boolean;
    messegeType: string;
    message: string;
  };
  listValuePopupObject: {
    showPopup: boolean;
    listValueId: string;
    popupTitle: string;
  };
  loaderObject: {
    showLoader: boolean;
    loaderType: string;
    loaderBody: string;
    loaderTittle: string;
  };
  uiCustomizerDetailsList: {
    Required: [];
    Disabled: [];
    Renamed: [];
    Hidden: [];
    Sections: [];
    FieldCollection: [];
    Grids: [];
    Validation: [];
  };
  rulesList: {
    Tabs: [];
  };
  formButtonPermissionList: {
    Buttons: [];
  };
  formActionPermissionList: {
    Actions: [];
  };
  notification: {
    Value: 0;
  };
  GridColumns: [];
  singleViewDataObject: {
    [key: string]: {};
  };
}

const initialState: CommonState = {
  formObject: {
    data: {},
  },
  byPageObject: {
    TotalRows: 0,
    Columns: [],
    Data: [],
  },
  listValuesDataObject: {},
  errorObject: {
    showMessage: false,
    messegeType: '',
    message: '',
  },
  listValuePopupObject: {
    showPopup: false,
    listValueId: '',
    popupTitle: '',
  },
  loaderObject: {
    showLoader: false,
    loaderType: '',
    loaderBody: '',
    loaderTittle: '',
  },
  uiCustomizerDetailsList: {
    Required: [],
    Disabled: [],
    Renamed: [],
    Hidden: [],
    Sections: [],
    FieldCollection: [],
    Grids: [],
    Validation: [],
  },
  rulesList: {
    Tabs: [],
  },
  formButtonPermissionList: {
    Buttons: [],
  },
  formActionPermissionList: {
    Actions: [],
  },
  notification: {
    Value: 0,
  },
  GridColumns: [],
  singleViewDataObject: {},
};

export function commonReducer(state = initialState, action: any) {
  switch (action.type) {
    case commonConstants.GET_UI_CUSTOMIZER_DETAILS_REQUEST:
      return {
        ...state,
        uiCustomizerDetailsList: {},
      };
    case commonConstants.GET_UI_CUSTOMIZER_DETAILS_SUCCESS:
      return {
        ...state,
        uiCustomizerDetailsList: {
          ...state.uiCustomizerDetailsList,
          data: action.payload ? action.payload.data : [],
        },
      };
    case commonConstants.GET_BUTTON_PERMISSION_DETAILS_REQUEST:
      return {
        ...state,
        formButtonPermissionList: {},
      };
    case commonConstants.GET_BUTTON_PERMISSION_DETAILS_SUCCESS:
      return {
        ...state,
        formButtonPermissionList: {
          ...state.formButtonPermissionList,
          data: action.payload ? action.payload.data : [],
        },
      };
    case commonConstants.GET_ACTION_PERMISSION_DETAILS_REQUEST:
      return {
        ...state,
        formActionPermissionList: {},
      };
    case commonConstants.GET_ACTION_PERMISSION_DETAILS_SUCCESS:
      return {
        ...state,
        formActionPermissionList: {
          ...state.formActionPermissionList,
          data: action.payload ? action.payload.data : [],
        },
      };
    case commonConstants.GET_NOTIFICATION_HISTORY_COUNT_REQUEST:
      return {
        ...state,
        notification: {
          Value: 0,
        },
      };
    case commonConstants.GET_NOTIFICATION_HISTORY_COUNT_SUCCESS:
      return {
        ...state,
        notification: {
          Value:
            action.payload && action.payload.data[0].Value
              ? action.payload.data[0].Value
              : 0,
        },
      };
    case commonConstants.GET_RULES_REQUEST:
      return {
        ...state,
        rulesList: {
          Tabs: [],
        },
      };
    case commonConstants.GET_RULES_SUCCESS:
      return {
        ...state,
        rulesList: {
          ...state.rulesList,
          Tabs: action.payload ? action.payload.data.Tabs : [],
        },
      };
   
   
    
   
    case commonConstants.GET_DETAILS_BY_PAGE_SUCCESS:
      return {
        ...state,
        byPageObject: {
          ...state.byPageObject,
          Data: action.payload ? action.payload.data.data.gridData : [],
          TotalRows: action.payload ? action.payload.data.data.rowCount : 0,
          Columns: action.payload ? action.payload.data.data.columns : [],
        },
      };
    case commonConstants.GET_DETAILS_BY_PAGE_COLUMNS_REQUEST:
      return {
        ...state,
        GridColumns: [],
      };
    case commonConstants.GET_DETAILS_BY_PAGE_COLUMNS_SUCCESS:
      return {
        ...state,
        GridColumns: action.payload ? action.payload.data.data : [],
      };
    case commonConstants.UPDATE_COMMON_TABLE_COLUMNS_REQUEST:
      return {
        ...state,
        GridColumns: [],
      };
    case commonConstants.UPDATE_COMMON_TABLE_COLUMNS_SUCCESS:
      return {
        ...state,
        GridColumns: action.payload ? action.payload.data.data : [],
      };
    case commonConstants.SHOW_LIST_VALUE_POPUP:
      return {
        ...state,
        listValuePopupObject: {
          ...state.listValuePopupObject,
          showPopup: true,
          listValueId: action.listValueId,
          popupTitle: action.popupTitle,
        },
      };
    case commonConstants.HIDE_LIST_VALUE_POPUP:
      return {
        ...state,
        listValuePopupObject: {
          ...state.listValuePopupObject,
          showPopup: false,
          listValueId: '',
          popupTitle: '',
        },
      };
    case commonConstants.GET_COMMON_LIST_VALUES_REQUEST:
      if (!action.ListValueId) return state; // Skip if ListValueId is undefined
      return {
        ...state,
        listValuesDataObject: {
          ...state.listValuesDataObject,
          [action.ListValueId]: {
            Data: [],
            TotalRows: 0,
          },
        },
      };
    case commonConstants.GET_COMMON_LIST_VALUES_SUCCESS:
      if (!action.ListValueId) return state; // Skip if ListValueId is undefined
      return {
        ...state,
        listValuesDataObject: {
          ...state.listValuesDataObject,
          [action.ListValueId]: {
            Data: action.payload?.data?.data?.listData || [],
            TotalRows: action.payload?.data?.data?.rowCount || 0,
          },
        },
      };
    case commonConstants.GET_COMMON_DROPDOWN_VALUES_REQUEST:
      if (!action.ListValueId) return state;
      return {
        ...state,
        listValuesDataObject: {
          ...state.listValuesDataObject,
          [action.ListValueId]: {
            Data: [],
            TotalRows: 0,
          },
        },
      };
    case commonConstants.GET_COMMON_DROPDOWN_VALUES_SUCCESS:
      if (!action.ListValueId) return state;
      return {
        ...state,
        listValuesDataObject: {
          ...state.listValuesDataObject,
          [action.ListValueId]: {
            Data: action.payload,
            TotalRows: action.payload?.data?.data?.rowCount || 0,
          },
        },
      };
    case commonConstants.GET_SINGLE_VIEW_REQUEST:
      if (!action.formId) return state;
      return {
        ...state,
        singleViewDataObject: {
          ...state.singleViewDataObject,
          [action.formId]: {},
        },
      };
    case commonConstants.GET_SINGLE_VIEW_SUCCESS:
      if (!action.formId || !action.payload) return state;
      return {
        ...state,
        singleViewDataObject: {
          ...state.singleViewDataObject,
          [action.formId]: action.payload.data.data || {},
        },
      };
    default:
      return {
        ...state,
        isFormSubmit: false,
      };
  }
}
