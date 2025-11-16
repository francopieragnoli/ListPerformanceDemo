import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {RootTabParamList} from './types';
import FlashListScreen from '../screens/FlashListScreen';
import RecyclerListViewScreen from '../screens/RecyclerListViewScreen';
import LegendListScreen from '../screens/LegendListScreen';
import LegendListInvertedScreen from '../screens/LegendListInvertedScreen';

const Tab = createBottomTabNavigator<RootTabParamList>();

export const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#075E54',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          tabBarActiveTintColor: '#075E54',
          tabBarInactiveTintColor: '#667781',
          tabBarStyle: {
            backgroundColor: '#fff',
            borderTopWidth: 1,
            borderTopColor: '#E0E0E0',
          },
        }}>
        <Tab.Screen
          name="FlashList"
          component={FlashListScreen}
          options={{
            title: 'FlashList',
            tabBarLabel: 'FlashList',
          }}
        />
        <Tab.Screen
          name="RecyclerListView"
          component={RecyclerListViewScreen}
          options={{
            title: 'RecyclerListView',
            tabBarLabel: 'Recycler',
          }}
        />
        <Tab.Screen
          name="LegendList"
          component={LegendListScreen}
          options={{
            title: 'FlatList (Native)',
            tabBarLabel: 'FlatList',
          }}
        />
        <Tab.Screen
          name="LegendListInverted"
          component={LegendListInvertedScreen}
          options={{
            title: 'Legend List',
            tabBarLabel: 'Legend',
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};
