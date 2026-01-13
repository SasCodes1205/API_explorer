
import { commonConstants, errorAndSuuccessMessageConstants, loaderConstants } from '../constants';

export const commonActions = {
  addAppFormRequest,
  addAppFormSuccess,
  addAppFormError,
  showMessage,
  hideMessage,
  showLoader,
  hideLoader,
  handleError,
  showError,
  getUICustomizerDetailsRequest,
  getUICustomizerDetailsSuccess,
  getUICustomizerDetailsError,
  getButtonPermissionDetailsRequest,
  getButtonPermissionDetailsSuccess,
  getButtonPermissionDetailsError,
  getActionPermissionDetailsRequest,
  getActionPermissionDetailsSuccess,
  getActionPermissionDetailsError,
  getNotificationHistoryCountRequest,
  getNotificationHistoryCountSuccess,
  getNotificationHistoryCountError,
  getDetailsByPageRequest,
  getDetailsByPageSuccess,
  getDetailsByPageError,
  getRulesRequest,
  getRulesSuccess,
  getRulesError,
  getCommonGridColumnsRequest,
  getCommonGridColumnsSuccess,
  getCommonGridColumnsError,
  updateCommonTableColumnsRequest,
  updateCommonTableColumnsSuccess,
  updateCommonTableColumnsError,
  showListValueList,
  hideListValueList,
  getCommonListValuesRequest,
  getCommonListValuesSuccess,
  getCommonListValuesError,
  addCommonListValueRequest,
  addCommonListValueSuccess,
  addCommonListValueError,
  getCommonSingleViewRequest,
  getCommonSingleViewSuccess,
  getCommonSingleViewError,
  getCommonDropdownValuesRequest,
  getCommonDropdownValuesSuccess,
  getCommonDropdownValuesError,
};

function addAppFormRequest(){
  return {
      type: commonConstants.APP_FORM_ADD_REQUEST,
      payload: []
  }
}

function addAppFormSuccess(appForm:string,message:string){
  return {
      type: commonConstants.APP_FORM_ADD_SUCCESS,
      payload: appForm,
      message: message
  }
}

function addAppFormError(message:string){
  return {
      type: commonConstants.APP_FORM_ADD_ERROR,
      message: message
  }
}

function showMessage(messegeType:string,message:string){
  return {
      type: errorAndSuuccessMessageConstants.SHOW_MESSAGE,
      message: message,
      messegeType: messegeType
  }
}

function hideMessage(){
  return {
      type: errorAndSuuccessMessageConstants.HIDE_MESSAGE,
  }
}

function showLoader(loaderType:string,loaderBody:string,loaderTittle:string){
  return {
      type: loaderConstants.SHOW_LOADER,
      loaderType: loaderType,
      loaderBody: loaderBody,
      loaderTittle: loaderTittle
  }
}

function hideLoader(){
  return {
      type: loaderConstants.HIDE_LOADER,
  }
}

function getUICustomizerDetailsRequest(){
  return {
      type: commonConstants.GET_UI_CUSTOMIZER_DETAILS_REQUEST,
      payload: []
  }
}

function getUICustomizerDetailsSuccess(payload,message){
  return {
      type: commonConstants.GET_UI_CUSTOMIZER_DETAILS_SUCCESS,
      message: message,
      payload: payload
  }
}

function getUICustomizerDetailsError(message:string){
  return {
      type: commonConstants.GET_UI_CUSTOMIZER_DETAILS_ERROR,
      message: message
  }
}

function getButtonPermissionDetailsRequest(){
  return {
      type: commonConstants.GET_BUTTON_PERMISSION_DETAILS_REQUEST,
      payload: []
  }
}

function getButtonPermissionDetailsSuccess(payload,message){
  return {
      type: commonConstants.GET_BUTTON_PERMISSION_DETAILS_SUCCESS,
      message: message,
      payload: payload
  }
}

function getButtonPermissionDetailsError(message:string){
  return {
      type: commonConstants.GET_BUTTON_PERMISSION_DETAILS_ERROR,
      message: message
  }
}

function getActionPermissionDetailsRequest(){
  return {
      type: commonConstants.GET_ACTION_PERMISSION_DETAILS_REQUEST,
      payload: []
  }
}

function getActionPermissionDetailsSuccess(payload,message){
  return {
      type: commonConstants.GET_ACTION_PERMISSION_DETAILS_SUCCESS,
      message: message,
      payload: payload
  }
}

function getActionPermissionDetailsError(message:string){
  return {
      type: commonConstants.GET_ACTION_PERMISSION_DETAILS_ERROR,
      message: message
  }
}

function getNotificationHistoryCountRequest(){
  return {
      type: commonConstants.GET_NOTIFICATION_HISTORY_COUNT_REQUEST,
      payload: []
  }
}

function getNotificationHistoryCountSuccess(payload,message){
  return {
      type: commonConstants.GET_NOTIFICATION_HISTORY_COUNT_SUCCESS,
      message: message,
      payload: payload
  }
}

function getNotificationHistoryCountError(message:string){
  return {
      type: commonConstants.GET_NOTIFICATION_HISTORY_COUNT_ERROR,
      message: message
  }
}

function getDetailsByPageRequest(){
  return {
      type: commonConstants.GET_DETAILS_BY_PAGE_REQUEST,
      payload: []
  }
}

function getDetailsByPageSuccess(payload,message){
  console.log(payload)
  return {
      type: commonConstants.GET_DETAILS_BY_PAGE_SUCCESS,
      message: message,
      payload: payload
  }
}

function getDetailsByPageError(message:string){
  return {
      type: commonConstants.GET_DETAILS_BY_PAGE_ERROR,
      message: message
  }
}

function getRulesRequest(){
  return {
      type: commonConstants.GET_RULES_REQUEST,
      payload: []
  }
}

function getRulesSuccess(payload,message){
  return {
      type: commonConstants.GET_RULES_SUCCESS,
      message: message,
      payload: payload
  }
}

function getRulesError(message:string){
  return {
      type: commonConstants.GET_RULES_ERROR,
      message: message
  }
}

function getCommonGridColumnsRequest(){
  return {
      type: commonConstants.GET_DETAILS_BY_PAGE_COLUMNS_REQUEST,
      payload: []
  }
}

function getCommonGridColumnsSuccess(payload,message){
  console.log(payload)
  return {
      type: commonConstants.GET_DETAILS_BY_PAGE_COLUMNS_SUCCESS,
      message: message,
      payload: payload
  }
}

function getCommonGridColumnsError(message:string){
  return {
      type: commonConstants.GET_DETAILS_BY_PAGE_COLUMNS_ERROR,
      message: message
  }
}

function updateCommonTableColumnsRequest(){
  return {
      type: commonConstants.UPDATE_COMMON_TABLE_COLUMNS_REQUEST,
      payload: []
  }
}

function updateCommonTableColumnsSuccess(payload,message){
  console.log(payload)
  return {
      type: commonConstants.UPDATE_COMMON_TABLE_COLUMNS_SUCCESS,
      message: message,
      payload: payload
  }
}

function updateCommonTableColumnsError(message:string){
  return {
      type: commonConstants.UPDATE_COMMON_TABLE_COLUMNS_ERROR,
      message: message
  }
}

function showListValueList(listValueId:string,popupTitle:string){
  return {
      type: commonConstants.SHOW_LIST_VALUE_POPUP,
      listValueId: listValueId,
      popupTitle: popupTitle
  }
}

function hideListValueList(){
  return {
      type: commonConstants.HIDE_LIST_VALUE_POPUP,
  }
}

function getCommonListValuesRequest(){
  return {
      type: commonConstants.GET_COMMON_LIST_VALUES_REQUEST,
      payload: []
  }
}

function getCommonListValuesSuccess(payload,message,listValueId){
  return {
      type: commonConstants.GET_COMMON_LIST_VALUES_SUCCESS,
      message: message,
      payload: payload,
      ListValueId:listValueId
  }
}

function getCommonListValuesError(message:string){
  return {
      type: commonConstants.GET_COMMON_LIST_VALUES_ERROR,
      message: message
  }
}

function addCommonListValueRequest(){
  return {
      type: commonConstants.ADD_COMMON_LIST_VALUE_REQUEST,
      payload: []
  }
}

function addCommonListValueSuccess(payload,message){
  return {
      type: commonConstants.ADD_COMMON_LIST_VALUE_SUCCESS,
      message: message,
      payload: payload
  }
}

function addCommonListValueError(message:string){
  return {
      type: commonConstants.ADD_COMMON_LIST_VALUE_ERROR,
      message: message
  }
}

// In your actions file
export function handleError(error) {
  console.error("An error occurred:", error);
  return { type: "HANDLE_ERROR", error };
}

// Optionally, add a method to show error messages
export function showError(message) {
  return { type: "SHOW_ERROR_MESSAGE", message };
}

function getCommonSingleViewRequest(){
  return {
      type: commonConstants.GET_SINGLE_VIEW_REQUEST,
      payload: []
  }
}

function getCommonSingleViewSuccess(payload,message,formId){

  return {
      type: commonConstants.GET_SINGLE_VIEW_SUCCESS,
      message: message,
      formId: formId,
      payload: payload
  }
}

function getCommonSingleViewError(message:string){
  return {
      type: commonConstants.GET_SINGLE_VIEW_ERROR,
      message: message
  }
}

function getCommonDropdownValuesRequest(){
  return {
      type: commonConstants.GET_COMMON_DROPDOWN_VALUES_REQUEST,
      payload: []
  }
}

function getCommonDropdownValuesSuccess(rawPayload, message, listValueId) {

  const formattedPayload = Array.isArray(rawPayload?.data?.data)
    ? rawPayload.data.data.map((item: any,index:any) => ({
        label: item.label,
        value: item.value,
      }))
    : [];

  return {
    type: commonConstants.GET_COMMON_DROPDOWN_VALUES_SUCCESS,
    message,
    payload: formattedPayload,
    ListValueId: listValueId
  };
}

function getCommonDropdownValuesError(message:string){
  return {
      type: commonConstants.GET_COMMON_DROPDOWN_VALUES_ERROR,
      message: message
  }
}