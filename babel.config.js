module.exports = {
  presets: [
    'module:metro-react-native-babel-preset',
    '@babel/preset-typescript',
  ],

  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: [
          '.ios.js',
          '.android.js',
          '.js',
          '.ts',
          '.tsx',
          '.json',
          '.jsx',
        ],
        alias: {
          '@arth': './src',
          '@api': './src/api',
          '@config': './src/config',
          '@assets': './src/assets',
          '@themes': './src/themes',
          '@service': './src/service',
          '@reduxstore': './src/redux',
        },
      },
    ],
  ],
};
