import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { moderateScale } from 'react-native-size-matters'

import HomeScreen from '../screens/HomeScreen/HomeScreen'
import TransactionsScreen from '../screens/TransactionsScreen/TransactionsScreen'
import ProfileScreen from '../screens/ProfileScreen/ProfileScreen'
import { useTheme } from '../constants'
import HomeIcon from '../assets/svg-icon/home.svg'
import HomeIconPrimary from '../assets/svg-icon/home-primary.svg'
import TransactionIcon from '../assets/svg-icon/transaction.svg'
import TransactionIconPrimary from '../assets/svg-icon/transaction-primary.svg'
import ProfileIcon from '../assets/svg-icon/profile.svg'
import ProfileIconPrimary from '../assets/svg-icon/profile-primary.svg'

const Tab = createBottomTabNavigator()

const BottomTabs = () => {
  const { colors } = useTheme()
  const iconSize = moderateScale(24)

  const renderIcon = (Icon, IconActive, focused) => {
    const IconComponent = focused ? IconActive : Icon
    return <IconComponent width={iconSize} height={iconSize} />
  }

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
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) =>
            renderIcon(HomeIcon, HomeIconPrimary, focused),
        }}
      />
      <Tab.Screen
        name="Transactions"
        component={TransactionsScreen}
        options={{
          tabBarIcon: ({ focused }) =>
            renderIcon(TransactionIcon, TransactionIconPrimary, focused),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) =>
            renderIcon(ProfileIcon, ProfileIconPrimary, focused),
        }}
      />
    </Tab.Navigator>
  )
}

export default BottomTabs
