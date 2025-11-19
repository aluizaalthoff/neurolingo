#!/bin/bash
# Pre-bundle JavaScript without Metro watching all files
set -e

echo "Bundling JavaScript for iOS..."

# Increase file limit
ulimit -n 65536

# Create bundle directory
mkdir -p ios/Neurolingo/main.jsbundle

# Use React Native's bundler directly
npx react-native bundle \
  --platform ios \
  --dev false \
  --entry-file index.js \
  --bundle-output ios/Neurolingo/main.jsbundle \
  --assets-dest ios/Neurolingo \
  --reset-cache

echo "JavaScript bundle created successfully at ios/Neurolingo/main.jsbundle"
