import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Linking,
  Platform,
  ScrollView,
  Image,
} from 'react-native';

import {getStyles} from './HomeScreen.styles';
import { moderateScale } from 'react-native-size-matters'
import pumps from '../../data/pumps';
import {useLocationManager} from '../../Hooks/LocationManager';
import {GOOGLE_MAPS_API_KEY} from '../../constants/google';
import StatusBar from '../../component/StatusBar';
import {useTheme} from '../../constants';
import Gps_Icon from '../../assets/svg-icon/gps-icon.svg';
import Call_Icon from '../../assets/svg-icon/call.svg';

const openMaps = (latitude, longitude, label) => {
  const encodedLabel = encodeURIComponent(label);
  const iosUrl = `maps:0,0?q=${encodedLabel}@${latitude},${longitude}`;
  const androidUrl = `geo:0,0?q=${latitude},${longitude}(${encodedLabel})`;
  const webUrl = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
  const url = Platform.OS === 'ios' ? iosUrl : androidUrl;

  Linking.canOpenURL(url)
    .then(canOpen => Linking.openURL(canOpen ? url : webUrl))
    .catch(() => Linking.openURL(webUrl));
};

const HomeScreen = () => {
  const {colors} = useTheme();
  const [address, setAddress] = useState('');
  const [flatNumber, setFlatNumber] = useState('');
  const [city, setCity] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [geocodeStatus, setGeocodeStatus] = useState('');
  const [deliveryType, setDeliveryType] = useState('Working Area');
  const [fuelType, setFuelType] = useState('Petrol');
  const [quantity, setQuantity] = useState('10');
  const [deliveryTime, setDeliveryTime] = useState('Today, 6:00 PM');
  const {
    location: currentLocation,
    status: locationStatus,
    fetchLocation,
  } = useLocationManager();

  const styles = getStyles(colors);

  const reverseGeocode = async (latitude, longitude) => {
    if (!GOOGLE_MAPS_API_KEY) {
      setGeocodeStatus('Google Maps API key missing.');
      return;
    }

    setGeocodeStatus('Resolving address...');
    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${GOOGLE_MAPS_API_KEY}`,
      );
      const data = await response.json();
      if (data.status !== 'OK' || !data.results?.length) {
        setGeocodeStatus('Unable to resolve address.');
        return;
      }

      const result = data.results[0];
      const components = result.address_components || [];
      const cityComponent = components.find(component =>
        component.types.includes('locality'),
      );
      const postalComponent = components.find(component =>
        component.types.includes('postal_code'),
      );

      setAddress(result.formatted_address || '');
      if (cityComponent?.long_name) setCity(cityComponent.long_name);
      if (postalComponent?.long_name) setZipCode(postalComponent.long_name);
      setGeocodeStatus('');
    } catch (error) {
      setGeocodeStatus(error?.message || 'Unable to resolve address.');
    }
  };

  const handleFetchLocation = async () => {
    const coords = await fetchLocation();
    if (coords?.latitude && coords?.longitude) {
      reverseGeocode(coords.latitude, coords.longitude);
    }
  };

  const quickActions = [
    {key: 'track', title: 'Track Order', subtitle: 'Live status'},
    {key: 'support', title: 'Support', subtitle: 'Help & chat'},
  ];

  const deliveryTypeOptions = ['Working Area', 'Flat', 'On Road'];
  const fuelOptions = ['Petrol', 'Diesel', 'Premium'];
  const timeOptions = ['Now', 'Today, 6:00 PM', 'Tomorrow, 9:00 AM'];

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <StatusBar
        backgroundColor={colors.primary}
        barStyle="dark-content"
        translucent={false}
      />
        <View style={styles.header}>
        <Image
          source={require('../../assets/img/iFuel-Logo.webp')}
          style={styles.logo}
          resizeMode="contain"
        />
        <View style={styles.headerBadge}>
          <Call_Icon
            width={moderateScale(16)}
            height={moderateScale(16)}
            style={styles.headerBadgeIcon}
          />
          <Text style={styles.headerBadgeText}>Support</Text>
        </View>
      </View>
      <View style={styles.locationBar}>
        <View style={styles.locationTextBlock}>
          <Text style={styles.locationBarLabel}>Delivery Location</Text>
          <Text style={styles.locationBarValue}>
            {address.length > 0
              ? address
              : currentLocation
              ? `Lat ${currentLocation.latitude.toFixed(
                  4,
                )} · Long ${currentLocation.longitude.toFixed(4)}`
              : 'Set delivery address'}
          </Text>
          {(locationStatus.length > 0 || geocodeStatus.length > 0) && (
            <Text style={styles.locationBarStatus}>
              {locationStatus || geocodeStatus}
            </Text>
          )}
        </View>
        <TouchableOpacity
          style={styles.locationBarButton}
          onPress={handleFetchLocation}>
            <Gps_Icon width={moderateScale(26)} height={moderateScale(26)} />
        </TouchableOpacity>
      </View>

      <View style={styles.heroCard}>
        <View style={styles.heroRow}>
          <View style={styles.heroInfo}>
            <Text style={styles.heroTitle}>Fast, safe fuel delivery</Text>
            <Text style={styles.heroSubtitle}>Avg. arrival 30-45 mins</Text>
            <View style={styles.heroPillRow}>
              <View style={styles.heroPill}>
                <Text style={styles.heroPillText}>Trusted partners</Text>
              </View>
              <View style={styles.heroPillMuted}>
                <Text style={styles.heroPillMutedText}>Secure payment</Text>
              </View>
            </View>
          </View>
          <View style={styles.heroMeter}>
            <Text style={styles.heroMeterLabel}>ETA</Text>
            <Text style={styles.heroMeterValue}>32m</Text>
            <Text style={styles.heroMeterSub}>Nearby trucks</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Schedule Delivery</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <Text style={styles.sectionCaption}>Everything you need, faster</Text>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.actionRow}>
          {quickActions.map(action => (
            <View key={action.key} style={styles.actionCard}>
              <Text style={styles.actionTitle}>{action.title}</Text>
              <Text style={styles.actionSubtitle}>{action.subtitle}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.card}>
        <View style={styles.cardHeaderRow}>
          <Text style={styles.cardTitle}>Fuel Order</Text>
          <Text style={styles.cardMeta}>Minimum 5L</Text>
        </View>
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
        <Text style={styles.label}>Delivery Type</Text>
        <View style={styles.chipRow}>
          {deliveryTypeOptions.map(option => {
            const isActive = option === deliveryType;
            return (
              <TouchableOpacity
                key={option}
                style={isActive ? styles.chipActive : styles.chip}
                onPress={() => setDeliveryType(option)}>
                <Text
                  style={isActive ? styles.chipTextActive : styles.chipText}>
                  {option}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
        <Text style={styles.label}>Fuel Type</Text>
        <View style={styles.chipRow}>
          {fuelOptions.map(option => {
            const isActive = option === fuelType;
            return (
              <TouchableOpacity
                key={option}
                style={isActive ? styles.chipActive : styles.chip}
                onPress={() => setFuelType(option)}>
                <Text
                  style={isActive ? styles.chipTextActive : styles.chipText}>
                  {option}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
        <View style={styles.row}>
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
          <View style={styles.flexItem}>
            <Text style={styles.label}>Preferred Time</Text>
            <TextInput
              placeholder="Today, 6:00 PM"
              placeholderTextColor={colors.muted}
              value={deliveryTime}
              onChangeText={setDeliveryTime}
              style={styles.input}
            />
          </View>
        </View>
        <View style={styles.timeRow}>
          {timeOptions.map(option => {
            const isActive = option === deliveryTime;
            return (
              <TouchableOpacity
                key={option}
                style={isActive ? styles.timeChipActive : styles.timeChip}
                onPress={() => setDeliveryTime(option)}>
                <Text
                  style={
                    isActive ? styles.timeChipTextActive : styles.timeChipText
                  }>
                  {option}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
        <TouchableOpacity style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Confirm & Pay</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Nearest Petrol Pumps</Text>
        <FlatList
          data={pumps}
          keyExtractor={item => item.id}
          scrollEnabled={false}
          renderItem={({item}) => (
            <View style={styles.listItem}>
              <View>
                <Text style={styles.listTitle}>{item.name}</Text>
                <Text style={styles.listSubtitle}>{item.distance} away</Text>
              </View>
              <TouchableOpacity
                style={styles.outlineButton}
                onPress={() =>
                  openMaps(item.latitude, item.longitude, item.name)
                }>
                <Text style={styles.outlineButtonText}>Navigate</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      </View>
    </ScrollView>
  );
};

export default HomeScreen;
