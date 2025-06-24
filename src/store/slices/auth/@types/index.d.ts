export interface TokenType {
  accessToken?: string;
  refreshToken?: string;
}
export interface AuthState {
  token: string;
  fcmToken: string;
  errorStatus: number;
  showTutorial: boolean;
  showFullLoader: boolean;
  isFirstInstall: boolean;
  isSocialLogin: boolean;
  isAppleLogin: boolean;
  showFilterCoach: boolean;
  showSortCoach: boolean;
  showFilterButtonCoach: boolean;
  profilePopUpMessage: string;
}
export interface VerifyOtpDTO {
  readonly otp: string;
}

export interface LoginDatatype {
  email: string;
  password: string;
}
export interface RegisterUserDataType {
  email: string | undefined;
  phoneNumber: string | undefined;
  password: string;
}
export interface CheckUserNameDataType {
  usernameId: string;
}
