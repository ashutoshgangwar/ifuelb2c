import React, { useMemo, useState } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
} from 'react-native'
import { useTheme } from '../../constants'

import { styles } from './LoginScreen.styles'
import StatusBar from '../../component/StatusBar'

const LoginScreen = ({ navigation }) => {
  const { colors } = useTheme()
  const [mobile, setMobile] = useState('')
  const [otp, setOtp] = useState('')
  const [stage, setStage] = useState('mobile')

  const maskedNumber = useMemo(() => {
    if (mobile.length < 4) return mobile
    return `${mobile.slice(0, 2)}******${mobile.slice(-2)}`
  }, [mobile])

  const handleSendOtp = () => {
    if (mobile.length !== 10) {
      Alert.alert('Invalid Number', 'Enter a 10-digit mobile number.')
      return
    }
    setStage('otp')
  }

  const handleVerify = () => {
    const normalizedOtp = otp.replace(/\D/g, '')
    if (normalizedOtp.length < 4) {
      Alert.alert('Invalid OTP', 'Enter the OTP sent to your phone.')
      return
    }
    navigation.replace('Main')
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={[styles.screen, { backgroundColor: colors.primary }]}
    >
       <StatusBar
          backgroundColor={colors.primary}
          barStyle="dark-content"
          translucent={false}
        />
      <View style={styles.logoWrap}>
        <Image
          source={require('../../assets/img/iFuel-Logo.webp')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={[styles.brand, { color: colors.white }]}>iFuel Delivery</Text>
        <Text style={[styles.subtitle, { color: colors.white }]}>OTP Login</Text>
      </View>

      <View style={[styles.card, { backgroundColor: colors.surface }]}
      >
        <Text style={[styles.title, { color: colors.text }]}>Welcome Back</Text>
        <Text style={[styles.subtitle, { color: colors.muted }]}>
          {stage === 'mobile'
            ? 'Verify your mobile number to continue.'
            : `Enter the OTP sent to ${maskedNumber}.`}
        </Text>

        {stage === 'mobile' ? (
          <>
            <Text style={[styles.label, { color: colors.muted }]}>Mobile Number</Text>
            <TextInput
              placeholder="Enter 10-digit number"
              placeholderTextColor={colors.muted}
              value={mobile}
              onChangeText={setMobile}
              keyboardType="number-pad"
              maxLength={10}
              style={[styles.input, { borderColor: colors.border, color: colors.text }]}
            />
            <TouchableOpacity
              style={[styles.primaryButton, { backgroundColor: colors.primary }]}
              onPress={handleSendOtp}
            >
              <Text style={[styles.primaryButtonText, { color: colors.white }]}>Send OTP</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <Text style={[styles.label, { color: colors.muted }]}>One Time Password</Text>
            <TextInput
              placeholder="Enter 6-digit OTP"
              placeholderTextColor={colors.muted}
              value={otp}
              onChangeText={(value) => setOtp(value.replace(/\D/g, ''))}
              keyboardType="number-pad"
              maxLength={6}
              style={[styles.input, { borderColor: colors.border, color: colors.text }]}
            />
            <TouchableOpacity
              style={[styles.primaryButton, { backgroundColor: colors.primaryDark }]}
              onPress={handleVerify}
            >
              <Text style={[styles.primaryButtonText, { color: colors.white }]}>Verify & Continue</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.linkButton} onPress={() => setStage('mobile')}>
              <Text style={[styles.linkText, { color: colors.primaryDark }]}>Change number</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </KeyboardAvoidingView>
  )
}

export default LoginScreen
