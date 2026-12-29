// Learn more https://docs.expo.io/guides/customizing-metro
const { getDefaultConfig } = require("expo/metro-config");
const path = require("path");

const config = getDefaultConfig(__dirname);

// npm v7+ will install ../node_modules/react, ../node_modules/react-native, and ../node_modules/expo
// because of peerDependencies/devDependencies. Exclude the parent copies when bundling so the example
// always resolves its own SDK version.
config.resolver.blockList = [
  ...Array.from(config.resolver.blockList ?? []),
  // On windows the path will resolve with `\`. We need to escape it with `\\` for the RegExp.
  new RegExp(path.resolve(__dirname, "..", "node_modules", "react").replace(/\\/g, "\\\\")),
  new RegExp(path.resolve(__dirname, "..", "node_modules", "react-native").replace(/\\/g, "\\\\")),
  new RegExp(path.resolve(__dirname, "..", "node_modules", "expo").replace(/\\/g, "\\\\")),
];

config.resolver.nodeModulesPaths = [
  path.resolve(__dirname, "./node_modules"),
  path.resolve(__dirname, "../node_modules"),
];

config.resolver.extraNodeModules = {
  "expo-progress-slider": "..",
  expo: path.resolve(__dirname, "./node_modules/expo"),
  react: path.resolve(__dirname, "./node_modules/react"),
  "react-native": path.resolve(__dirname, "./node_modules/react-native"),
};

config.watchFolders = [path.resolve(__dirname, "..")];

config.transformer.getTransformOptions = async () => ({
  transform: {
    experimentalImportSupport: false,
    inlineRequires: true,
  },
});

module.exports = config;
