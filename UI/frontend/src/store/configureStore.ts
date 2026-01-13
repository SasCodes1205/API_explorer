import { createStore, applyMiddleware } from "redux";
import rootReducer from "../reducers";
import thunk, { ThunkMiddleware } from "redux-thunk";
import { AnyAction } from "redux";

// Create the store directly
const store = createStore(
  rootReducer,
  applyMiddleware(thunk as ThunkMiddleware<RootState, AnyAction>)
);

// Infer types
export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;

export default store;
