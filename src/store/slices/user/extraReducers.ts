import {ActionReducerMapBuilder, PayloadAction} from '@reduxjs/toolkit';

import {UserType} from './@types';
import {
  getAllUserPlansAction,
  getSubscriptionPlansAction,
  getUserAction,
  getUserNotificaionsAction,
  getUserResumeAction,
} from './action';

export const userExtraReducers = (
  builder: ActionReducerMapBuilder<UserType>,
) => {
  builder.addCase(getUserAction.pending, (state, action) => {});
  builder.addCase(getUserAction.fulfilled, (state, action) => {
    state.bio = action.payload.user.bio;
    state.dob = action.payload.user.dob;
    state.name = action.payload.user.name;
    state.email = action.payload.user.email;
    state.userId = action.payload.user.userId;
    state.githubUrl = action.payload.user.githubUrl;
    state.image = action.payload.user.profileUrl;
    state.policies = action.payload.user.policies;
    state.phoneNumber = action.payload.user.phoneNumber;
    state.usernameId = action.payload.user.usernameId;
    state.gender = action.payload.user.gender;
    state.documents = action.payload.user.documents;
  });
  builder.addCase(getUserResumeAction.fulfilled, (state, action) => {
    state.resumeDetails = action.payload;
  });
  builder.addCase(getUserNotificaionsAction.fulfilled, (state, action) => {
    state.notification = action.payload;
  });
  builder.addCase(getAllUserPlansAction.fulfilled, (state, action) => {
    console.log('action.payload Hariom', action.payload);
    state.myPlans = action.payload;
  });
  builder.addCase(getSubscriptionPlansAction.fulfilled, (state, action) => {
    state.subscriptions = action.payload;
  });
  builder.addCase(getUserAction.rejected, (state, action) => {
    state = {...state};
  });
};
