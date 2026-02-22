import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'


import HomeScreen from '../screens/HomeScreen/HomeScreen'
import TransactionsScreen from '../screens/TransactionsScreen/TransactionsScreen'
import ProfileScreen from '../screens/ProfileScreen/ProfileScreen'
import { useTheme } from '../constants'

const Tab = createBottomTabNavigator()

const BottomTabs = () => {
  const { colors } = useTheme()
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          borderTopWidth: 0,
          backgroundColor: colors.surface,
          height: 64,
          paddingBottom: 8,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Transactions" component={TransactionsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  )
}

export default BottomTabs
