import React from 'react'
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native'

import { getStyles } from './TransactionsScreen.styles'
import { useTheme } from '../../constants'

const TransactionsScreen = () => {
  const { colors } = useTheme()
  const styles = getStyles(colors)
  const transactions = [
    { id: 't1', title: 'Home Delivery - Petrol', status: 'On the way', amount: '₹1,450' },
    { id: 't2', title: 'Pump Visit - Diesel', status: 'Completed', amount: '₹2,300' },
    { id: 't3', title: 'Home Delivery - Petrol', status: 'Scheduled', amount: '₹980' },
  ]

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
    </ScrollView>
  )
}

export default TransactionsScreen
