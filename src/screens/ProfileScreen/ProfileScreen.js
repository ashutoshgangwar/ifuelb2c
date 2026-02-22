import React, { useState } from 'react'
import { View, Text, TouchableOpacity, Switch, Image, ScrollView } from 'react-native'
import { useTheme } from '../../constants'
import { getStyles } from './ProfileScreen.styles'

const ProfileScreen = () => {
  const { colors } = useTheme()
  const styles = getStyles(colors)
  const [notifications, setNotifications] = useState(true)
  const [locationAccess, setLocationAccess] = useState(true)

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Image
          source={require('../../assets/img/iFuel-Logo.webp')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.headerTitle}>Profile</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Ashutosh Gangwar</Text>
        <Text style={styles.listSubtitle}>Premium Fuel Member</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.settingsRow}>
          <Text style={styles.listTitle}>Push Notifications</Text>
          <Switch value={notifications} onValueChange={setNotifications} />
        </View>
        <View style={styles.settingsRow}>
          <Text style={styles.listTitle}>Location Access</Text>
          <Switch value={locationAccess} onValueChange={setLocationAccess} />
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Quick Actions</Text>
        <TouchableOpacity style={styles.outlineButtonFull}>
          <Text style={styles.outlineButtonText}>Manage Addresses</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.outlineButtonFull}>
          <Text style={styles.outlineButtonText}>Payment Methods</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.outlineButtonFull}>
          <Text style={styles.outlineButtonText}>Support</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}

export default ProfileScreen
