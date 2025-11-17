/**
 * Neurolingo - Main App Component
 * English Language Learning App
 */

import React from 'react';
import {
  NavigationContainer,
  DefaultTheme,
  DarkTheme,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import HomeScreen from './screens/HomeScreen';
import PDFViewerScreen from './screens/PDFViewerScreen';
import { theme } from './theme';

const Stack = createNativeStackNavigator();

// Custom theme based on Neurolingo design
const NeuroingoTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: theme.colors.primary[500],
    background: theme.colors.neutral[0],
    card: theme.colors.neutral[0],
    text: theme.colors.neutral[900],
    border: theme.colors.neutral[200],
    notification: theme.colors.error[500],
  },
};

function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <NavigationContainer theme={NeuroingoTheme}>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            cardStyle: {
              backgroundColor: theme.colors.neutral[0],
            },
          }}
        >
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{
              animationEnabled: true,
            }}
          />
          <Stack.Screen
            name="PDFViewer"
            component={PDFViewerScreen}
            options={{
              animationEnabled: true,
              animationTypeForReplace: 'pop',
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
