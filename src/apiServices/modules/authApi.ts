import {privateApi, publicApi} from 'apiServices/apiServices';
import ENDPOINTS from 'apiServices/endpoints';

const {AuthApi} = ENDPOINTS;

const verifyEmailApi = async (body: {email: string}) => {
  return publicApi.post<any>(AuthApi.sendOtpToEmail, body);
};

const validateOtpAndSignUpApi = async () => {
  return await publicApi.post<any>(AuthApi.verifyEmailOtp);
};

const validateEmailWithOtpApi = async (body: {email: string; otp: string}) => {
  return await publicApi.post<any>(AuthApi.verifyEmailOtp, body);
};

const validatePhonewithOtpAPi = async (body: {
  phoneNumber: string;
  otp: string;
}) => {
  return await publicApi.post<any>(AuthApi.verifyPhoneOtp, body);
};

const verifyPhoneApi = async (body: {phoneNumber: string}) => {
  return publicApi.post<any>(AuthApi.sendOtpToPhone, body);
};

const loginApi = async (body: {email: string; password: string}) => {
  console.log('body', body);
  return publicApi.post<any>(AuthApi.login, body);
};
const registerUserApi = async (body: {email: string; password: string}) => {
  console.log('body', body);
  return publicApi.post<any>(AuthApi.registerWithPasswordAndEmail, body);
};

const saveUserStepOneApi = (data: any) => {
  console.log('body', data);
  return privateApi.post<any>(AuthApi.saveStepOne, data);
};

const saveCtcDetailsAPi = (body: any) => {
  console.log('body', body);
  return privateApi.post<any>(AuthApi.saveCtc, body);
};

const saveEpfDetailsAPi = (body: any) => {
  console.log('body', body);
  return privateApi.post<any>(AuthApi.saveEpf, body);
};
const saveDocumentsAPi = (body: any) => {
  console.log('body', body);
  return privateApi.post<any>(AuthApi.saveDocuments, body);
};
const checkUserNameAPi = (body: any) => {
  console.log('body', body);
  return publicApi.post<any>(AuthApi.checkUserName, body);
};

const setFCMToken = (body: any) => {
  console.log('body', body);
  return privateApi.post<any>(AuthApi.setFCMToken, body);
};

const uploadMedia = (body: any) => {
  console.log('body', body);
  return privateApi.post<any>(AuthApi.uploadMedia, body, {
    headers: {'Content-Type': 'multipart/form-data'},
  });
};

const getMedia = (body: any) => {
  console.log('body', body);
  return privateApi.post<any>(AuthApi.getMediaFile, body, {
    headers: {'Content-Type': 'multipart/form-data'},
  });
};
export {
  loginApi,
  verifyEmailApi,
  verifyPhoneApi,
  registerUserApi,
  saveCtcDetailsAPi,
  saveEpfDetailsAPi,
  saveUserStepOneApi,
  validateEmailWithOtpApi,
  validateOtpAndSignUpApi,
  validatePhonewithOtpAPi,
  checkUserNameAPi,
  saveDocumentsAPi,
  setFCMToken,
  uploadMedia,
  getMedia,
};
