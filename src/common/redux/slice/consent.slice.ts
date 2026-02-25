import { ReduxState } from "@/common/redux/hooks";
import { PayloadAction, createSlice } from "@reduxjs/toolkit";

interface ConsentState {
  consent: boolean;
}

const initialState: ConsentState = {
  consent: false,
};

export const consentSlice = createSlice({
  name: "consent",
  initialState,
  reducers: {
    setConsent: (state, action: PayloadAction<boolean>) => {
      state.consent = action.payload;
    },
  },
});

export const consentSelector = (state: ReduxState) => state.consent.consent;
