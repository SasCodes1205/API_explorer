import {requestMethods} from '../helpers';
import {commonActions} from '../actions';
import {apiConstants} from '../constants';
import { Dispatch } from 'redux';


export const commonServices = {
    getCSRF,
    getJWT,
    refreshTokens,
    getUICustomizerDetails,
    getRules,
    getButtonPermissionDetails,
    getActionPermissionDetails,
    getNotificationHistoryCount,
    getCommonDataGridList,
    getCommonDataGridColumns,
    updateCommonTableColumns,
    getCommonListValues,
    addCommonListValue,
    getCommonSingleView,
    getCommonDropdownValues
};

function getCSRF() {
    console.log(apiConstants.API_BASE_URL_LOCAL+apiConstants.CSRF_ENDPOINT)
    return  (dispatch: Dispatch) => {
           requestMethods.getNew(apiConstants.API_BASE_URL_LOCAL+apiConstants.CSRF_ENDPOINT,dispatch)
            .then(
                 response => {
                     return response;
                },
                error => {
                    //handle error 
                }
            );
    };
}

function getJWT() {
    return (dispatch: Dispatch) => {
        dispatch(commonActions.showLoader("Processing", "Processing", "Processing"));
        requestMethods.postNew(apiConstants.API_BASE_URL_LOCAL + apiConstants.JWT_ENDPOINT, {
            "userName":"sassa",
            "userId": 5
        },dispatch)
            .then(
                response => {
                    dispatch(commonActions.hideLoader());
                },
                error => {
                    //handle error 
                    dispatch(commonActions.hideLoader());
                }
            );
    };
}

function refreshTokens() {
    return (dispatch: Dispatch) => {
        dispatch(commonActions.showLoader("Processing", "Processing", "Processing"));
        requestMethods.postNew(apiConstants.API_BASE_URL_LOCAL + apiConstants.REFRESH_TOKEN_ENDPOINT, {
            "userName":"sassa",
            "userId": 5
        },dispatch)
            .then(
                response => {
                    dispatch(commonActions.hideLoader());
                },
                error => {
                    //handle error 
                    dispatch(commonActions.hideLoader());
                }
            );
    };
}

function getUICustomizerDetails(props:any) {
    return (dispatch: Dispatch) => {
        dispatch(commonActions.showLoader("Processing", "Processing", "Processing"));
        dispatch(commonActions.getUICustomizerDetailsRequest());
        requestMethods.get(apiConstants.API_BASE_URL + apiConstants.UI_CUSTOMIZER_DETAILS_ENDPOINT+'?processId=0&formId=1010&orgId=3&mode=1&userId=6733781081225', dispatch)
            .then(
                response => {
                    if (!response || !response.data || response.data.length === 0) {
                        dispatch(commonActions.getUICustomizerDetailsError('No data received or data is empty'));
                        dispatch(commonActions.hideLoader());
                    } else {
                        dispatch(commonActions.getUICustomizerDetailsSuccess(response, 'Succesfully Retrieved'));
                        dispatch(commonActions.hideLoader());
                    }
                },
                error => {
                    //handle error 
                    dispatch(commonActions.hideLoader());
                }
            );
    };
}

function getButtonPermissionDetails(props:any) {
    return (dispatch: Dispatch) => {
        dispatch(commonActions.showLoader("Processing", "Processing", "Processing"));
        dispatch(commonActions.getButtonPermissionDetailsRequest());
        requestMethods.get(apiConstants.API_BASE_URL + apiConstants.GET_BUTTON_PERMISSIONS_ENDPOINT+'?processId=0&formId='+props.formId+'&docId='+props.docId+'&mode='+props.mode+'&userId=6733781081225', dispatch)
            .then(
                response => {
                    if (!response || !response.data || response.data.length === 0) {
                        dispatch(commonActions.getButtonPermissionDetailsError('No data received or data is empty'));
                        dispatch(commonActions.hideLoader());
                    } else {
                        dispatch(commonActions.getButtonPermissionDetailsSuccess(response, 'Succesfully Retrieved'));
                        dispatch(commonActions.hideLoader());
                    }
                },
                error => {
                    //handle error 
                    dispatch(commonActions.hideLoader());
                }
            );
    };
}

function getActionPermissionDetails(props:any) {
    return (dispatch: Dispatch) => {
        dispatch(commonActions.showLoader("Processing", "Processing", "Processing"));
        dispatch(commonActions.getActionPermissionDetailsRequest());
        requestMethods.get(apiConstants.API_BASE_URL + apiConstants.GET_ACTION_PERMISSIONS_ENDPOINT+'?processId=0&formId='+props.formId+'&docId='+props.docId+'&mode='+props.mode+'&userId=6733781081225', dispatch)
            .then(
                response => {
                    if (!response || !response.data || response.data.length === 0) {
                        dispatch(commonActions.getActionPermissionDetailsError('No data received or data is empty'));
                        dispatch(commonActions.hideLoader());
                    } else {
                        dispatch(commonActions.getActionPermissionDetailsSuccess(response, 'Succesfully Retrieved'));
                        dispatch(commonActions.hideLoader());
                    }
                },
                error => {
                    //handle error 
                    dispatch(commonActions.hideLoader());
                }
            );
    };
}

function getNotificationHistoryCount(props:any) {
    return (dispatch: Dispatch) => {
        dispatch(commonActions.showLoader("Processing", "Processing", "Processing"));
        dispatch(commonActions.getNotificationHistoryCountRequest());
        requestMethods.get(apiConstants.API_BASE_URL + apiConstants.GET_NOTIFICATION_HISTORY_COUNT_ENDPOINT+'?orgId=3&category=3&userId=6733781081225', dispatch)
            .then(
                response => {
                    if (!response || !response.data || response.data.length === 0) {
                        dispatch(commonActions.getNotificationHistoryCountError('No data received or data is empty'));
                        dispatch(commonActions.hideLoader());
                    } else {
                        dispatch(commonActions.getNotificationHistoryCountSuccess(response, 'Succesfully Retrieved'));
                        dispatch(commonActions.hideLoader());
                    }
                },
                error => {
                    //handle error 
                    dispatch(commonActions.hideLoader());
                }
            );
    };
}

function getRules(props:any) {
    return (dispatch: Dispatch) => {
        dispatch(commonActions.showLoader("Processing", "Processing", "Processing"));
        dispatch(commonActions.getRulesRequest());
        requestMethods.get(apiConstants.API_BASE_URL + apiConstants.GET_RULES_ENDPOINT+'?formId='+props.formId+'&orgId=3&processId=0&userId=0', dispatch)
            .then(
                response => {
                    if (!response || !response.data || response.data.length === 0) {
                        dispatch(commonActions.getRulesError('No data received or data is empty'));
                        dispatch(commonActions.hideLoader());
                    } else {
                        dispatch(commonActions.getRulesSuccess(response, 'Succesfully Retrieved'));
                        dispatch(commonActions.hideLoader());
                    }
                },
                error => {
                    //handle error 
                    dispatch(commonActions.hideLoader());
                }
            );
    };
}

function getCommonDataGridList(props:any) {
    return (dispatch: Dispatch) => {
        dispatch(commonActions.showLoader("Processing", "Processing", "Processing"));
        dispatch(commonActions.getDetailsByPageRequest());
        requestMethods.get(
            apiConstants.API_BASE_URL_LOCAL +
            apiConstants.GET_COMMON_LIST_VIEW_ENDPOINT +
            '?formId=' + props.formId +
            '&pageSize=' + props.pageSize +
            '&pageNumber=' + props.pageNumber,
            dispatch
           )
            .then(
                response => {
                    if (!response || !response.data || response.data.length === 0) {
                        dispatch(commonActions.getDetailsByPageError('No data received or data is empty'));
                        dispatch(commonActions.hideLoader());
                    } else {
                        dispatch(commonActions.getDetailsByPageSuccess(response, 'Succesfully Retrieved'));
                        dispatch(commonActions.hideLoader());
                    }
                },
                error => {
                    //handle error 
                    dispatch(commonActions.hideLoader());
                }
            );
    };
}
    function getCommonDataGridColumns(props:any) {
        return (dispatch: Dispatch) => {
            dispatch(commonActions.showLoader("Processing", "Processing", "Processing"));
            dispatch(commonActions.getCommonGridColumnsRequest());
            requestMethods.get(apiConstants.API_BASE_URL_LOCAL + apiConstants.GET_COMMON_LIST_COLUMNS_ENDPOINT+'?formId='+props.formId+'', dispatch)
                .then(
                    response => {
                        if (!response || !response.data || response.data.length === 0) {
                            dispatch(commonActions.getCommonGridColumnsError('No data received or data is empty'));
                            dispatch(commonActions.hideLoader());
                        } else {
                            dispatch(commonActions.getCommonGridColumnsSuccess(response, 'Succesfully Retrieved'));
                            dispatch(commonActions.hideLoader());
                        }
                    },
                    error => {
                        //handle error 
                        dispatch(commonActions.hideLoader());
                    }
                );
        };
    }

    
function updateCommonTableColumns(params: any) {
    return (dispatch: Dispatch) => {
        dispatch(commonActions.showLoader("Processing", "Processing", "Processing"));
        dispatch(commonActions.updateCommonTableColumnsRequest());
            requestMethods.post(apiConstants.API_BASE_URL_LOCAL + apiConstants.UPDATE_COMMON_TABLE_COLUMNS, params, dispatch)
                .then(
                    response => {
                        dispatch(commonActions.updateCommonTableColumnsSuccess(response, 'Successfully Updated'));
                        dispatch(commonActions.hideLoader());
                        dispatch(commonActions.showMessage('success', 'Successfully Updated Grid Columns'));
                    },
                    error => {
                        dispatch(commonActions.hideLoader());
                    }
                );
    };
}

function getCommonListValues(props:any) {
    return (dispatch: Dispatch) => {
        dispatch(commonActions.showLoader("Processing", "Processing", "Processing"));
        dispatch(commonActions.getCommonListValuesRequest());
        requestMethods.get(apiConstants.API_BASE_URL_LOCAL + apiConstants.GET_COMMON_LIST_VALUES+'?listValueId='+props.formId+'', dispatch)
            .then(
                response => {
                    if (!response || !response.data || response.data.length === 0) {
                        dispatch(commonActions.getCommonListValuesError('No data received or data is empty'));
                        dispatch(commonActions.hideLoader());
                    } else {
                        dispatch(commonActions.getCommonListValuesSuccess(response, 'Succesfully Retrieved',props.formId));
                        dispatch(commonActions.hideLoader());
                    }
                },
                error => {
                    //handle error 
                    dispatch(commonActions.hideLoader());
                }
         );
     };
}

function addCommonListValue(props:any) {
    return (dispatch: Dispatch) => {
        dispatch(commonActions.showLoader("Processing", "Processing", "Processing"));
        dispatch(commonActions.addCommonListValueRequest());
        requestMethods.post(apiConstants.API_BASE_URL_LOCAL + apiConstants.ADD_COMMON_LIST_VALUE,
            {
                "ListValueId": Number(props.listValueId),
                "EntityDataList": props.data
            }
            ,dispatch)
            .then(
                response => {
                    if (!response || !response.data || response.data.length === 0) {
                        dispatch(commonActions.addCommonListValueError('No data received or data is empty'));
                        dispatch(commonActions.hideLoader());
                    } else {
                        dispatch(commonActions.addCommonListValueSuccess(response, 'Succesfully Added'));
                        dispatch(commonActions.hideLoader());
                    }
                },
                error => {
                    //handle error 
                    dispatch(commonActions.hideLoader());
                }
            );
    };
}

function getCommonDropdownValues(props: any) {
  return (dispatch: Dispatch) => {
    dispatch(
      commonActions.showLoader('Processing', 'Processing', 'Processing'),
    );
    dispatch(commonActions.getCommonDropdownValuesRequest());
    requestMethods
      .get(
        apiConstants.API_BASE_URL_LOCAL + apiConstants.GET_COMMON_DROPDOWN_VALUES+ '?formId=' +
          props.formId,
        dispatch,
      )
      .then(
        (response) => {
          if (!response || !response.data || response.data.length === 0) {
            dispatch(
              commonActions.getCommonDropdownValuesError(
                'No data received or data is empty',
              ),
            );
            dispatch(commonActions.hideLoader());
          } else {
            dispatch(
              commonActions.getCommonDropdownValuesSuccess(
                response,
                'Succesfully Retrieved',
                props.formId,
              ),
            );
            dispatch(commonActions.hideLoader());
          }
        },
        (error) => {
          //handle error
          dispatch(commonActions.hideLoader());
        },
      );
  };
}

function getCommonSingleView(props: any) {
  return (dispatch: Dispatch) => {
    dispatch(
      commonActions.showLoader('Processing', 'Processing', 'Processing'),
    );
    dispatch(commonActions.getCommonSingleViewRequest());
    requestMethods
      .get(
        apiConstants.API_BASE_URL_LOCAL +
          apiConstants.GET_SINGLE_VIEW +
          '?formId=' +
          props.formId +
          '&id=' +
          props.id+
          '&tenantId=' +
          props.tenantId,
        dispatch,
      )
      .then(
        (response) => {
          if (!response || !response.data || response.data.length === 0) {
            dispatch(
              commonActions.getCommonSingleViewError(
                'No data received or data is empty',
              ),
            );
            dispatch(commonActions.hideLoader());
          } else {
            dispatch(
              commonActions.getCommonSingleViewSuccess(
                response,
                'Succesfully Retrieved',
                props.formId,
              ),
            );
            dispatch(commonActions.hideLoader());
          }
        },
        (error) => {
          //handle error
          dispatch(commonActions.hideLoader());
        },
      );
  };
}





