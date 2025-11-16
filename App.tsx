/**
 * List Performance Demo
 * A React Native app comparing FlashList, RecyclerListView, and Legend List
 *
 * @format
 */

import React from 'react';
import {StatusBar} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {AppNavigator} from './src/navigation/AppNavigator';

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#075E54" />
      <AppNavigator />
    </SafeAreaProvider>
  );
}

export default App;
