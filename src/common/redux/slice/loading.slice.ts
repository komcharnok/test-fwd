import { ReduxState } from "@/common/redux/hooks";
import { PayloadAction, createSlice } from "@reduxjs/toolkit";

const initialState: { loading: boolean } = {
  loading: false,
};

export const loadingSlice = createSlice({
  name: "loading",
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
});

export const loadingSelector = (state: ReduxState) => state.loading;
