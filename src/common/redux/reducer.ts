import { combineReducers } from "@reduxjs/toolkit";
import { loadingSlice } from "./slice/loading.slice";
import { consentSlice } from "./slice/consent.slice";

const reducer = combineReducers({
  loading: loadingSlice.reducer,
  consent: consentSlice.reducer,
});

export default reducer;
