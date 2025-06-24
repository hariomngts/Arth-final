import { useRoute } from '@react-navigation/native';
import React from 'react';
import { WebView } from 'react-native-webview';

const WebViewScreen = (props: any) => {
  const param = useRoute()?.params;
  const { style = { flex: 1 }, ...rest } = props;
  return <WebView source={{ uri: param?.uri }} style={style} {...rest} />;
};

export default WebViewScreen;
