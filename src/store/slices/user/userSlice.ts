import { PayloadAction, createSlice } from "@reduxjs/toolkit";

import { UserType } from "./@types";
import { userExtraReducers } from "./extraReducers";

const initialState = {
  dob: "",
  name: "",
  image: "",
  phone: "",
  email: "",
  userId: "",
  policies: [],
  usernameId: "",
  resumeDetails: {},
  notification: [],
  registerFlag:''
  
} as UserType;

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUserDetails: (state, action: PayloadAction<UserType>) => {
      return { ...state, ...action.payload };
    },
  },
  extraReducers: userExtraReducers,
});

// Action creators are generated for each case reducer function
export const { setUserDetails } = userSlice.actions;
const userReducer = userSlice.reducer;

export default userReducer;
