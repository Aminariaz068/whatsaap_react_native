import { View, Text } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'

const MainLayout = () => {
  return (
    <Stack screenOptions={{headerShown:false}}>
        <Text>MainLayout</Text>
    </Stack>
  )
}

export default MainLayout