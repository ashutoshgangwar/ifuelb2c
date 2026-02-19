import React, { useState } from 'react'
import { NavigationContainer } from '@react-navigation/native'
import BottomTabs from './src/navigation/BottomTabs'
import LoginScreen from './src/screens/LoginScreen'

const App = () => {
  const [isVerified, setIsVerified] = useState(false)

  return (
    <NavigationContainer>
      {isVerified ? (
        <BottomTabs />
      ) : (
        <LoginScreen onVerified={() => setIsVerified(true)} />
      )}
    </NavigationContainer>
  )
}

export default App