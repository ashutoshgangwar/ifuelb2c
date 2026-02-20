import React, { useState } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Linking,
  Platform,
  ScrollView,
  Image,
} from 'react-native'
import { useTheme } from '../constants'
import pumps from '../data/pumps'
import { useLocationManager } from '../Hooks/LocationManager'
import { GOOGLE_MAPS_API_KEY } from '../constants/google'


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
  const [geocodeStatus, setGeocodeStatus] = useState('')
  const [fuelType, setFuelType] = useState('Petrol')
  const [quantity, setQuantity] = useState('10')
  const [deliveryTime, setDeliveryTime] = useState('Today, 6:00 PM')
  const { location: currentLocation, status: locationStatus, fetchLocation } =
    useLocationManager()

  const styles = getStyles(colors)

  const reverseGeocode = async (latitude, longitude) => {
    if (!GOOGLE_MAPS_API_KEY) {
      setGeocodeStatus('Google Maps API key missing.')
      return
    }

    setGeocodeStatus('Resolving address...')
    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${GOOGLE_MAPS_API_KEY}`,
      )
      const data = await response.json()
      if (data.status !== 'OK' || !data.results?.length) {
        setGeocodeStatus('Unable to resolve address.')
        return
      }

      const result = data.results[0]
      const components = result.address_components || []
      const cityComponent = components.find(component =>
        component.types.includes('locality'),
      )
      const postalComponent = components.find(component =>
        component.types.includes('postal_code'),
      )

      setAddress(result.formatted_address || '')
      if (cityComponent?.long_name) setCity(cityComponent.long_name)
      if (postalComponent?.long_name) setZipCode(postalComponent.long_name)
      setGeocodeStatus('')
    } catch (error) {
      setGeocodeStatus(error?.message || 'Unable to resolve address.')
    }
  }

  const handleFetchLocation = async () => {
    const coords = await fetchLocation()
    if (coords?.latitude && coords?.longitude) {
      reverseGeocode(coords.latitude, coords.longitude)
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
        {(locationStatus.length > 0 || geocodeStatus.length > 0) && (
          <Text style={styles.locationStatus}>
            {locationStatus || geocodeStatus}
          </Text>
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
