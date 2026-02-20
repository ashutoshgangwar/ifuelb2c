import { useCallback, useState } from 'react';
import { Platform, Linking, Alert } from 'react-native';
import Geolocation from '@react-native-community/geolocation';
import DeviceInfo from 'react-native-device-info';
import {
  check,
  PERMISSIONS,
  RESULTS,
  request,
  openSettings,
} from 'react-native-permissions';

const IS_IOS = Platform.OS === 'ios';
const LOCATION_TIMEOUT = 8000;
const INDOOR_TIMEOUT = 20000;
const LOCATION_MAX_AGE = 10000;
const MIN_ACCURACY = 150;
const CACHE_DURATION = 3000;

let cachedLocation = null;
let cacheTimestamp = 0;

const LocationManager = {
  permissionStatus: null,
  watchId: null,
  locationInterval: null,

  /** ✅ Check location permission */
  checkLocationPermission: async () => {
    try {
      if (IS_IOS) {
        const inUse = await check(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
        const always = await check(PERMISSIONS.IOS.LOCATION_ALWAYS);
        LocationManager.permissionStatus =
          inUse === RESULTS.GRANTED || always === RESULTS.GRANTED;
      } else {
        const fine = await check(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION);
        const coarse = await check(PERMISSIONS.ANDROID.ACCESS_COARSE_LOCATION);
        LocationManager.permissionStatus =
          fine === RESULTS.GRANTED || coarse === RESULTS.GRANTED;
      }
      return LocationManager.permissionStatus;
    } catch (error) {
      console.error('Error checking location permission:', error);
      return false;
    }
  },

  /** ✅ Request location permission */
  requestLocationPermission: async (showSettings = true) => {
    try {
      if (LocationManager.permissionStatus === true) return true;

      if (IS_IOS) {
        const inUse = await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
        if (inUse === RESULTS.GRANTED) {
          await request(PERMISSIONS.IOS.LOCATION_ALWAYS);
          LocationManager.permissionStatus = true;
          return true;
        } else {
          if (showSettings) LocationManager.showPermissionAlert();
          return false;
        }
      } else {
        const fine = await request(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION);
        const coarse = await request(PERMISSIONS.ANDROID.ACCESS_COARSE_LOCATION);
        const granted = fine === RESULTS.GRANTED || coarse === RESULTS.GRANTED;
        LocationManager.permissionStatus = granted;
        if (!granted && showSettings) LocationManager.showPermissionAlert();
        return granted;
      }
    } catch (error) {
      console.error('Error requesting location permission:', error);
      return false;
    }
  },

  /** ✅ Show alert for denied permission */
  showPermissionAlert: () => {
    Alert.alert(
      'Location Permission Required',
      'Location permission is required to use this feature. Please enable it in settings.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Open Settings', onPress: () => openSettings() },
      ]
    );
  },

  /** ✅ Check if GPS is enabled */
  checkGPS: async () => {
    try {
      const enabled = await DeviceInfo.isLocationEnabled();
      if (!enabled) {
        Alert.alert(
          'Location Services Disabled',
          'Please enable Location Services in settings to continue.',
          [
            { text: 'Cancel', style: 'cancel' },
            {
              text: 'Open Settings',
              onPress: () => {
                try {
                  if (IS_IOS) {
                    Linking.openURL('App-Prefs:root=Privacy&path=LOCATION');
                  } else {
                    Linking.openSettings();
                  }
                } catch (err) {
                  console.error('Failed to open settings:', err);
                }
              },
            },
          ]
        );
        return false;
      }
      return true;
    } catch (error) {
      console.error('Error checking GPS:', error);
      return false;
    }
  },

  /** ✅ Get current location (with caching & fallback) */
  getCurrentPosition: (options = {}) => {
    return new Promise((resolve, reject) => {
      if (
        cachedLocation &&
        Date.now() - cacheTimestamp < CACHE_DURATION &&
        cachedLocation.accuracy < MIN_ACCURACY
      ) {
        console.log('📍 Using cached location');
        resolve({ coords: cachedLocation, timestamp: cacheTimestamp });
        return;
      }

      let resolved = false;
      const timeout = options.indoor ? INDOOR_TIMEOUT : LOCATION_TIMEOUT;

      const highAccuracy = new Promise((res, rej) => {
        Geolocation.getCurrentPosition(
          pos => res(pos),
          err => rej(err),
          {
            enableHighAccuracy: true,
            timeout,
            maximumAge: LOCATION_MAX_AGE,
            ...options,
          }
        );
      });

      const fallback = new Promise((res, rej) => {
        setTimeout(() => {
          if (!resolved) {
            Geolocation.getCurrentPosition(
              pos => res(pos),
              err => rej(err),
              { enableHighAccuracy: false, timeout: 5000 }
            );
          }
        }, 3000);
      });

      Promise.race([highAccuracy, fallback])
        .then(pos => {
          if (resolved) return;
          resolved = true;
          if (pos.coords.accuracy < MIN_ACCURACY) {
            cachedLocation = pos.coords;
            cacheTimestamp = Date.now();
          }
          resolve(pos);
        })
        .catch(err => {
          if (!resolved) {
            resolved = true;
            reject(err);
          }
        });
    });
  },

  /** ✅ Start location tracking (internal logging only) */
  startLocationTracking: () => {
    try {
      LocationManager.stopLocationTracking();
      console.log('📡 [LocationManager] Continuous GPS tracking started');

      if (Platform.OS === 'android') {
        Geolocation.setRNConfiguration({
          skipPermissionRequests: false,
          authorizationLevel: 'always',
          locationProvider: 'auto',
        });
      }

      // 🔁 Live updates
      LocationManager.watchId = Geolocation.watchPosition(
        pos => {
          const { latitude, longitude, accuracy, speed } = pos.coords;

          if (accuracy > MIN_ACCURACY) {
            console.warn(`⚠️ Inaccurate GPS (${accuracy.toFixed(1)}m)`);
            return;
          }

          cachedLocation = pos.coords;
          cacheTimestamp = Date.now();

          console.log('📍 Location update:', {
            lat: latitude.toFixed(6),
            lng: longitude.toFixed(6),
            accuracy: `${accuracy.toFixed(1)}m`,
            speed: speed ? `${(speed * 3.6).toFixed(1)} km/h` : 'N/A',
          });
        },
        err => {
          console.error('❌ Location watch error:', err);
        },
        {
          enableHighAccuracy: true,
          distanceFilter: 3,
          interval: 3000,
          fastestInterval: 1000,
          maximumAge: 5000,
        }
      );

      // 🔁 Android fallback interval
      if (Platform.OS === 'android') {
        if (LocationManager.locationInterval) {
          clearInterval(LocationManager.locationInterval);
        }

        LocationManager.locationInterval = setInterval(async () => {
          try {
            const pos = await LocationManager.getCurrentPosition({
              enableHighAccuracy: true,
              timeout: 8000,
            });

            if (pos?.coords) {
              console.log('📍 Background location:', {
                lat: pos.coords.latitude.toFixed(6),
                lng: pos.coords.longitude.toFixed(6),
                accuracy: `${pos.coords.accuracy.toFixed(1)}m`,
              });
            }
          } catch (err) {
            console.log('⚠️ Background location poll error:', err.message);
          }
        }, 5000);
      }
    } catch (error) {
      console.error('❌ startLocationTracking error:', error);
    }
  },

  /** ✅ Stop tracking */
  stopLocationTracking: () => {
    if (LocationManager.watchId !== null) {
      Geolocation.clearWatch(LocationManager.watchId);
      console.log('🛑 [LocationManager] Stopped GPS tracking');
      LocationManager.watchId = null;
    }

    if (LocationManager.locationInterval) {
      clearInterval(LocationManager.locationInterval);
      LocationManager.locationInterval = null;
    }
  },

  /** ✅ Clear cache */
  clearLocationCache: () => {
    cachedLocation = null;
    cacheTimestamp = 0;
    console.log('🧹 Location cache cleared');
  },

  /** ✅ Distance calculation */
  calculateDistance: (lat1, lon1, lat2, lon2) => {
    if (!lat1 || !lon1 || !lat2 || !lon2) return 0;
    const R = 6371000;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  },
};

export default LocationManager;

export const useLocationManager = () => {
  const [location, setLocation] = useState(null);
  const [status, setStatus] = useState('');
  const [isFetching, setIsFetching] = useState(false);

  const fetchLocation = useCallback(async (options = {}) => {
    if (isFetching) return;
    setIsFetching(true);
    setStatus('Fetching current location...');

    try {
      const hasPermission = await LocationManager.checkLocationPermission();
      if (!hasPermission) {
        const granted = await LocationManager.requestLocationPermission(true);
        if (!granted) {
          setStatus('Location permission denied.');
          return null;
        }
      }

      const gpsEnabled = await LocationManager.checkGPS();
      if (!gpsEnabled) {
        setStatus('Location services disabled.');
        return null;
      }

      const position = await LocationManager.getCurrentPosition({
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000,
        ...options,
      });

      if (position?.coords) {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setStatus('');
        return {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };
      }
      return null;
    } catch (error) {
      setStatus(error?.message || 'Unable to fetch location.');
      return null;
    } finally {
      setIsFetching(false);
    }
  }, [isFetching]);

  return {
    location,
    status,
    isFetching,
    fetchLocation,
  };
};