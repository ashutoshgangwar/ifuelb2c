import React, { useState } from 'react'
import { View, Text, StyleSheet, TouchableOpacity, Switch, Image } from 'react-native'
import { useTheme } from '../constants'

const ProfileScreen = () => {
  const { colors } = useTheme()
  const styles = getStyles(colors)
  const [notifications, setNotifications] = useState(true)
  const [locationAccess, setLocationAccess] = useState(true)

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Image
          source={require('../assets/img/iFuel-Logo.webp')}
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
    </View>
  )
}

const getStyles = colors =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.primary,
      padding: 20,
      gap: 16,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    logo: {
      width: 48,
      height: 34,
    },
    headerTitle: {
      fontSize: 22,
      fontWeight: '700',
      color: colors.white,
    },
    card: {
      backgroundColor: colors.surface,
      padding: 16,
      borderRadius: 16,
      gap: 12,
      shadowColor: '#0f172a',
      shadowOpacity: 0.12,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 4 },
      elevation: 2,
    },
    cardTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: colors.text,
    },
    listTitle: {
      fontSize: 15,
      fontWeight: '600',
      color: colors.text,
    },
    listSubtitle: {
      fontSize: 13,
      color: colors.muted,
      marginTop: 4,
    },
    settingsRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    outlineButtonFull: {
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 10,
      paddingHorizontal: 14,
      paddingVertical: 10,
    },
    outlineButtonText: {
      color: colors.primary,
      fontWeight: '700',
    },
  })

export default ProfileScreen
