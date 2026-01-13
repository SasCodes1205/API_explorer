import { combineReducers } from 'redux';
import {commonReducer,CommonState} from './common.reducer';


export interface RootState {
  common:  CommonState; 
 
  
}

const rootReducer = combineReducers({
  common: commonReducer
});


export default rootReducer;
