import { View, Text, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Feather from '@expo/vector-icons/Feather';
import ButtonCom from '@/src/components/atoms/ButtonCom';
import OTPInput from "@codsod/react-native-otp-input";
import { router } from 'expo-router';

const Verify_otp = () => {
    const [otp, setOTP] = useState("")
    const Back_loginpage=()=>{
      router.push("/(auth)/login")
    }

    const Go_To_main =()=>{
      router.push("/(main)")
    }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Feather name="arrow-left" size={30} color="black" onPress={Back_loginpage}/>
        <Text style={{ fontSize: 20, fontWeight: 500 }}>Enter OTP Code</Text>
      </View>
      <View style={styles.body}>
        <Text style={{ fontSize: 15, fontWeight: 400 }}> Code has been send to +92 34******44</Text>
        <OTPInput
          length={4}
          onOtpComplete={(txt: string) => setOTP(txt)}
          inputStyle={styles.otpInput}
        />
        <Text style={{ fontSize: 15, fontWeight: 400 }}>Resend Code in <Text style={{ color: "green" }}>56</Text> s</Text>

      </View>
      <View style={styles.footer}>
        <ButtonCom title="varify" onPress={Go_To_main} />
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    justifyContent: "space-between"
  },
  otpInput: {
    width: 60,
    height: 60,
    fontSize: 20,
  },
  header: {
    flexDirection: "row",
    gap: 10
  },
  body: {
    alignItems: "center",
    gap: 30,
  },
  footer: {
    alignItems: "center"
  }
})

export default Verify_otp