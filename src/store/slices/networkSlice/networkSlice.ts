import {PayloadAction, createSlice} from '@reduxjs/toolkit';

interface NetworkState {
  netInfo: boolean | null;
}
const initialState = {
  netInfo: true,
} as NetworkState;

export const networkSlice = createSlice({
  name: 'network',
  initialState,
  reducers: {
    setNetInfo: (state, action: PayloadAction<typeof initialState.netInfo>) => {
      state.netInfo = action.payload;
    },
  },
  extraReducers: () => {},
});

// Action creators are generated for each case reducer function
export const {setNetInfo} = networkSlice.actions;
const NetworkReducer = networkSlice.reducer;

export default NetworkReducer;
