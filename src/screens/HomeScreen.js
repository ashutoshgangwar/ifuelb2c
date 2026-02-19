import React, { useState } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Linking,
  PermissionsAndroid,
  Platform,
  ScrollView,
  Image,
} from 'react-native'
import { useTheme } from '../constants'
import pumps from '../data/pumps'
import Geolocation from '@react-native-community/geolocation'

const openMaps = (latitude, longitude, label) => {
  const encodedLabel = encodeURIComponent(label)
  const iosUrl = `maps:0,0?q=${encodedLabel}@${latitude},${longitude}`
  const androidUrl = `geo:0,0?q=${latitude},${longitude}(${encodedLabel})`
  const webUrl = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`
  const url = Platform.OS === 'ios' ? iosUrl : androidUrl

  Linking.canOpenURL(url)
    .then(canOpen => Linking.openURL(canOpen ? url : webUrl))
    .catch(() => Linking.openURL(webUrl))
}

const HomeScreen = () => {
  const { colors } = useTheme()
  const [address, setAddress] = useState('')
  const [flatNumber, setFlatNumber] = useState('')
  const [city, setCity] = useState('')
  const [zipCode, setZipCode] = useState('')
  const [currentLocation, setCurrentLocation] = useState(null)
  const [locationStatus, setLocationStatus] = useState('')
  const [fuelType, setFuelType] = useState('Petrol')
  const [quantity, setQuantity] = useState('10')
  const [deliveryTime, setDeliveryTime] = useState('Today, 6:00 PM')

  const styles = getStyles(colors)

  const requestLocationPermission = async () => {
    if (Platform.OS === 'ios') {
      const status = await Geolocation.requestAuthorization('whenInUse')
      return status === 'granted'
    }

    const result = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    )
    return result === PermissionsAndroid.RESULTS.GRANTED
  }

  const handleFetchLocation = async () => {
    setLocationStatus('Fetching current location...')
    try {
      const hasPermission = await requestLocationPermission()
      if (!hasPermission) {
        setLocationStatus('Location permission denied.')
        return
      }

      Geolocation.getCurrentPosition(
        position => {
          const { latitude, longitude } = position.coords
          setCurrentLocation({ latitude, longitude })
          setLocationStatus('')
        },
        error => {
          setLocationStatus(error.message || 'Unable to fetch location.')
        },
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 10000,
        },
      )
    } catch (error) {
      setLocationStatus('Unable to request location permission.')
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <View style={styles.header}>
        <Image
          source={require('../assets/img/iFuel-Logo.webp')}
          style={styles.logo}
          resizeMode="contain"
        />
        <View>
          <Text style={styles.headerTitle}>Fuel Delivery</Text>
          <Text style={styles.headerSubtitle}>Fast, safe, and doorstep fueling</Text>
        </View>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Current Location</Text>
        <Text style={styles.helperText}>Use your GPS to auto-detect location.</Text>
        {currentLocation ? (
          <Text style={styles.locationValue}>
            Lat {currentLocation.latitude.toFixed(5)} · Long{' '}
            {currentLocation.longitude.toFixed(5)}
          </Text>
        ) : (
          <Text style={styles.locationValue}>Location not set</Text>
        )}
        {locationStatus.length > 0 && (
          <Text style={styles.locationStatus}>{locationStatus}</Text>
        )}
        <TouchableOpacity style={styles.outlineButton} onPress={handleFetchLocation}>
          <Text style={styles.outlineButtonText}>Use Current Location</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Home Delivery Request</Text>
        <Text style={styles.label}>Delivery Address</Text>
        <TextInput
          placeholder="Enter delivery address"
          placeholderTextColor={colors.muted}
          value={address}
          onChangeText={setAddress}
          style={styles.input}
        />
        <View style={styles.row}>
          <View style={styles.flexItem}>
            <Text style={styles.label}>Flat / House No.</Text>
            <TextInput
              placeholder="Flat or house number"
              placeholderTextColor={colors.muted}
              value={flatNumber}
              onChangeText={setFlatNumber}
              style={styles.input}
            />
          </View>
          <View style={styles.flexItem}>
            <Text style={styles.label}>City</Text>
            <TextInput
              placeholder="City"
              placeholderTextColor={colors.muted}
              value={city}
              onChangeText={setCity}
              style={styles.input}
            />
          </View>
        </View>
        <Text style={styles.label}>Zip Code</Text>
        <TextInput
          placeholder="Zip code"
          placeholderTextColor={colors.muted}
          value={zipCode}
          onChangeText={setZipCode}
          keyboardType="numeric"
          style={styles.input}
        />
        <View style={styles.row}>
          <View style={styles.flexItem}>
            <Text style={styles.label}>Fuel Type</Text>
            <TextInput
              placeholder="Petrol"
              placeholderTextColor={colors.muted}
              value={fuelType}
              onChangeText={setFuelType}
              style={styles.input}
            />
          </View>
          <View style={styles.flexItem}>
            <Text style={styles.label}>Quantity (L)</Text>
            <TextInput
              placeholder="10"
              placeholderTextColor={colors.muted}
              value={quantity}
              onChangeText={setQuantity}
              keyboardType="numeric"
              style={styles.input}
            />
          </View>
        </View>
        <Text style={styles.label}>Preferred Time</Text>
        <TextInput
          placeholder="Today, 6:00 PM"
          placeholderTextColor={colors.muted}
          value={deliveryTime}
          onChangeText={setDeliveryTime}
          style={styles.input}
        />
        <TouchableOpacity style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Schedule Delivery</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Nearest Petrol Pumps</Text>
        <FlatList
          data={pumps}
          keyExtractor={item => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <View style={styles.listItem}>
              <View>
                <Text style={styles.listTitle}>{item.name}</Text>
                <Text style={styles.listSubtitle}>{item.distance} away</Text>
              </View>
              <TouchableOpacity
                style={styles.outlineButton}
                onPress={() => openMaps(item.latitude, item.longitude, item.name)}
              >
                <Text style={styles.outlineButtonText}>Navigate</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      </View>
    </ScrollView>
  )
}

const getStyles = colors =>
  StyleSheet.create({
    screen: {
      flexGrow: 1,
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
      width: 56,
      height: 40,
    },
    headerTitle: {
      fontSize: 22,
      fontWeight: '700',
      color: colors.white,
    },
    headerSubtitle: {
      fontSize: 13,
      color: colors.white,
      opacity: 0.9,
      marginTop: 2,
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
    helperText: {
      fontSize: 12,
      color: colors.muted,
    },
    locationValue: {
      fontSize: 14,
      fontWeight: '600',
      color: colors.text,
    },
    locationStatus: {
      fontSize: 12,
      color: colors.muted,
    },
    label: {
      fontSize: 12,
      fontWeight: '700',
      color: colors.muted,
      textTransform: 'uppercase',
    },
    input: {
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 10,
      padding: 12,
      fontSize: 14,
      color: colors.text,
      backgroundColor: colors.white,
    },
    row: {
      flexDirection: 'row',
      gap: 12,
    },
    flexItem: {
      flex: 1,
    },
    primaryButton: {
      backgroundColor: colors.primary,
      paddingVertical: 12,
      borderRadius: 12,
      alignItems: 'center',
    },
    primaryButtonText: {
      color: colors.white,
      fontWeight: '700',
      fontSize: 15,
    },
    outlineButton: {
      borderWidth: 1,
      borderColor: colors.primary,
      borderRadius: 10,
      paddingHorizontal: 14,
      paddingVertical: 8,
    },
    outlineButtonText: {
      color: colors.primary,
      fontWeight: '700',
    },
    listItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 10,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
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
  })

export default HomeScreen
