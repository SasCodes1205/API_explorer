import { combineReducers } from "redux";
import { commonReducer, CommonState } from "./common.reducer";
import { apiModulesReducer, ApiModulesState } from "./apiModules.reducer";
import { authReducer } from "./auth.reducer";

export interface RootState {
  common: CommonState;
  apiModules: ApiModulesState;  
}

const rootReducer = combineReducers({
  common: commonReducer,
  auth: authReducer,
  apiModules: apiModulesReducer,
});

export default rootReducer;
