const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');
const path = require('path');

const config = {
  transformer: {
    getTransformOptions: async () => ({
      transform: {
        experimentalImportSupport: false,
        inlineRequires: false,
      },
    }),
  },
  watchFolders: [
    path.resolve(__dirname, '.'),
  ],
  resolver: {
    blockList: /node_modules\/(?!react-native-pdf|@react-native|react-native|@react-navigation)[^/]*\/(?:android|ios)\/|\.xcodeproj\/|\.git\/|__tests__\/|\.jest\/|coverage\//,
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
