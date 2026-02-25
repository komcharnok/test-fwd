import { configureStore, ThunkDispatch } from "@reduxjs/toolkit";
import reducer from "./reducer";
import { ReduxState } from "./hooks";

const devToolSetting = process.env.reduxDevTool == "true" ? true : false;

const reduxStore = configureStore({
  reducer: reducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, //
    }),
  devTools: devToolSetting,
});

export type AppDispatch = typeof reduxStore.dispatch;
export type RootState = ReturnType<typeof reduxStore.getState>;

export type IThunkDispatch<T = ""> = {
  dispatch: ThunkDispatch<ReduxState, T, any>;
  getState: () => ReduxState;
};

export default reduxStore;
