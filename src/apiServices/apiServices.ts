// @ts-ignore
import {nanoid} from '@reduxjs/toolkit';
import axios, {
  AxiosError,
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
} from 'axios';
import {isIOS} from 'utils/platform';

import {storage, store} from '../store';

type RequestConfigType = AxiosRequestConfig & {
  _retry?: boolean;
};
let token = '';
const BASE_URL = 'https://5d5c8460c86c.ngrok-free.app/api/v1/';
const TEMP_DEVICE_TOKEN = nanoid(5);
const TEMP_DEVICE_ID = nanoid(5);
function createAxiosInstance(
  baseURL: string | undefined,
  requiresAuth: boolean,
): AxiosInstance {
  const instance = axios.create({
    baseURL: baseURL,
    timeout: 30000,
    headers: {
      Accept: 'application/json, text/plain, */*',
      'Content-Type': 'application/json',
    },
  });
  setupInterceptors(instance, requiresAuth);
  return instance;
}

const privateApi: AxiosInstance = createAxiosInstance(BASE_URL, true);
const publicApi: AxiosInstance = createAxiosInstance(BASE_URL, false);

const setAuthorizationToken = (token: string) => {
  if (token) {
    privateApi.defaults.headers.Authorization = `Bearer ${token}`;
  }
};

function setupInterceptors(instance: AxiosInstance, requiresAuth: boolean) {
  instance.interceptors.request.use(
    config => {
      const deviceToken = isIOS
          ? storage.getString('deviceToken') || TEMP_DEVICE_TOKEN
          : storage.getString('deviceId'),
        deviceId = storage.getString('deviceId') || TEMP_DEVICE_ID,
        storeState = store?.getState(),
        networkConnected = storeState?.NetworkReducer?.netInfo;
      console.log('deviceToken', deviceToken);
      if (config.headers) {
        if (requiresAuth) {
          // handle auth token
          const tempToken = store?.getState()?.authReducer?.token;
          // console.log('asdfsdf===', store?.getState()?.authReducer)
          token = tempToken;
          if (tempToken) {
            config.headers.Authorization = `Bearer ${tempToken}`;
          } else {
            return Promise.reject('Failed to inject access token');
          }
          console.log('REQUIRES AUTH TOKEN');
        }
      }

      if (!networkConnected) {
        // Toast.show(handleErrorToastConfig('Internet not connected'));
      }
      console.debug(
        `%c[Pre-Fetch] ${config.method?.toUpperCase()} request to ${
          config.url
        } with config `,
        'color: black; background: yellow;',
        config,
      );
      return config;
    },
    (error: Error | AxiosError) => {
      // Handle request errors here
      return Promise.reject(error);
    },
  );
  let retry = false;

  /**
   * @description check error message from response and show message according to screen
   */
  instance.interceptors.response.use(
    (response: AxiosResponse) => {
      // Modify the response data here
      retry = false;
      console.log('response==>>', response);
      console.debug(
        `%c[Post-Fetch] Response from ${response.config.url}`,
        'color: white; background: green;',
        response,
      );
      return response;
    },
    async (error: AxiosError | Error): Promise<AxiosError> => {
      if (axios.isAxiosError(error)) {
        console.log('error==>>', error);
        const {message} = error;
        const {statusText, status, data} =
          (error.response as AxiosResponse) ?? {};
        const originalConfig = error.config as RequestConfigType;
        if (__DEV__) {
          console.debug(
            `%c[Error] ${originalConfig.method?.toUpperCase()} request to ${
              originalConfig.url
            }`,
            'color: white; background: red;',
            error,
          );
        }
        if (status === 500 && data?.isSuccess === false) {
          return Promise.reject(
            new Error(data?.error || 'Something went wrong.'),
          );
        }
        if (requiresAuth && status === 401 && !retry) {
          originalConfig._retry = true;
          retry = true;
          // try {
          //   const rs = await tokenRefreshService();
          //   if (rs.data.isSuccess && rs.data.data) {
          //     const { accessToken } = rs.data.data;
          //     if (accessToken) {
          //       instance.defaults.headers.common.Authorization = `Bearer ${accessToken}`;
          //       store.dispatch(setTokens(rs.data.data));
          //       return instance(originalConfig);
          //     }
          //   } else {
          //     return Promise.reject('Failed to inject access token again!');
          //   }
          // } catch (_error: any) {
          //   console.log('refressshhh ka cact', error);
          //   retry = true;
          //   // await store?.dispatch(resetToken());
          //   if (_error.response && _error.response.data) {
          //     //ToDo Test it once API works fine.
          //     await store?.dispatch(resetToken());
          //     return Promise.reject(_error.response.data);
          //   }
          //   return Promise.reject(_error);
          // }
        }
      }
      return Promise.reject(error);
    },
  );
}

export {BASE_URL, privateApi, publicApi, setAuthorizationToken};
