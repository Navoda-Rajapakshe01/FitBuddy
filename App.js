// App.js
// Entry point wiring Redux, persistence, theming, and navigation.
import 'react-native-gesture-handler';
import React, { useMemo } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { Provider, useSelector } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { ActivityIndicator, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import RootNavigator from './src/navigation/RootNavigator';
import store, { persistor } from './src/store';
import { getTheme, ThemeContext } from './src/theme';

const AppInner = () => {
  const mode = useSelector((state) => state.theme.mode);
  const theme = useMemo(() => getTheme(mode), [mode]);

  return (
    <ThemeContext.Provider value={theme}>
      <NavigationContainer theme={theme.navigationTheme}>
        <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
        <RootNavigator />
      </NavigationContainer>
    </ThemeContext.Provider>
  );
};

export default function App() {
  return (
    <Provider store={store}>
      <PersistGate
        loading={
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <ActivityIndicator />
          </View>
        }
        persistor={persistor}
      >
        <AppInner />
      </PersistGate>
    </Provider>
  );
}
