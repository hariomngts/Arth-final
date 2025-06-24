/* eslint-disable import/no-extraneous-dependencies */
import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import { appleAuth } from '@invertase/react-native-apple-authentication';
import { GOOGLE_CLIENT_ID, WEB_CLIENT_ID } from '@config/index';
import { AccessToken, LoginManager } from 'react-native-fbsdk-next';

/**
 * Configure Google Login.
 */
GoogleSignin.configure({
  webClientId: WEB_CLIENT_ID,
  iosClientId: GOOGLE_CLIENT_ID,
  offlineAccess: true,
});

export const SocialLogin = {
  // Google Sign-In method
  googleLogin: async (success: Function, failure: Function) => {
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      success(userInfo);
    } catch (error: any) {
      switch (error.code) {
        case statusCodes.SIGN_IN_CANCELLED:
          break;
        case statusCodes.IN_PROGRESS:
          failure();
          break;
        case statusCodes.PLAY_SERVICES_NOT_AVAILABLE:
          failure();
          break;
        default:
          failure();
          break;
      }
    }
  },

  // Facebook Sign-In method
  facebookSignIn: async (
    success: (succes: any) => void,
    failure: () => void,
  ) => {
    try {
      const result = await LoginManager.logInWithPermissions([]);
      if (result.isCancelled) {
        return;
      }
      const data = await AccessToken.getCurrentAccessToken();
      success(data);
      if (!data) {
        failure();
      }
    } catch (error) {
      failure();
    }
  },

  // ToDo Revoke apple login in case of delete account.
  // Apple Sign-In method
  applelogin: async (success: any, failure: any) => {
    try {
      const appleAuthRequestResponse = await appleAuth.performRequest({
        requestedOperation: appleAuth.Operation.LOGIN,
        requestedScopes: [appleAuth.Scope.FULL_NAME, appleAuth.Scope.EMAIL],
      });
      const { user } = appleAuthRequestResponse;

      const credentialState = await appleAuth.getCredentialStateForUser(user);
      if (credentialState === appleAuth.State.AUTHORIZED) {
        // user is authenticated
        success(appleAuthRequestResponse);
      } else {
        failure();
      }
    } catch (err) {
      failure();
    }
  },

  // Google Log-Out method
  googleLogOut: async () => {
    await GoogleSignin.signOut();
  },
};
