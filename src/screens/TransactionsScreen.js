import React from 'react'
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native'
import { useTheme } from '../constants'

const TransactionsScreen = () => {
  const { colors } = useTheme()
  const styles = getStyles(colors)
  const transactions = [
    { id: 't1', title: 'Home Delivery - Petrol', status: 'On the way', amount: '₹1,450' },
    { id: 't2', title: 'Pump Visit - Diesel', status: 'Completed', amount: '₹2,300' },
    { id: 't3', title: 'Home Delivery - Petrol', status: 'Scheduled', amount: '₹980' },
  ]

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Image
          source={require('../assets/img/iFuel-Logo.webp')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.headerTitle}>Transactions</Text>
      </View>
      {transactions.map(item => (
        <View key={item.id} style={styles.cardRow}>
          <View>
            <Text style={styles.listTitle}>{item.title}</Text>
            <Text style={styles.listSubtitle}>{item.status}</Text>
          </View>
          <Text style={styles.amount}>{item.amount}</Text>
        </View>
      ))}
      <TouchableOpacity style={styles.primaryButton}>
        <Text style={styles.primaryButtonText}>View All Orders</Text>
      </TouchableOpacity>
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
    cardRow: {
      backgroundColor: colors.surface,
      padding: 16,
      borderRadius: 16,
      marginBottom: 12,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      shadowColor: '#0f172a',
      shadowOpacity: 0.12,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 4 },
      elevation: 2,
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
    amount: {
      fontSize: 16,
      fontWeight: '700',
      color: colors.text,
    },
    primaryButton: {
      backgroundColor: colors.primaryDark,
      paddingVertical: 12,
      borderRadius: 12,
      alignItems: 'center',
    },
    primaryButtonText: {
      color: colors.white,
      fontWeight: '700',
      fontSize: 15,
    },
  })

export default TransactionsScreen
