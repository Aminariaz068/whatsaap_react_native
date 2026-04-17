import { View, Text, StyleSheet, TextInput } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import ButtonCom from '@/src/components/atoms/ButtonCom'
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';

const login = () => {
  const moveOpt=()=>{
    router.push("/(auth)/verify_otp")
  }
  return (
    <SafeAreaView style={styles.conatiner}>
      <View style={styles.header}>
        <View style={styles.heading_container}>
          <Text style={styles.heading}>Enter your Phone Number</Text>
          <Text style={styles.description}>Whatsapp will need to varify your phone number. <Text style={styles.link_text}>What's my phone number?</Text> </Text>
        </View>
        <View style={styles.input_container}>
          <View style={styles.drop_menu}>
            <View></View>
            <Text style={{fontSize:15,fontWeight:600}}>India</Text>
            <MaterialCommunityIcons name="menu-down" size={30} color="black" />
          </View>
          <View style={styles.horizontel_line}></View>

          <View style={styles.input_main}>
            <View style={styles.cuntory_code}>
                <Text style={styles.code}>+92</Text>
                <View style={styles.horizontel_line}></View>
            </View>
            <View style={{gap:10}}>
             <TextInput style={{marginTop:10}} placeholder='Enter Your number' />
             <View style={styles.horizontel_line}></View>
            </View>

          </View>
        </View>
      </View>
      <View style={styles.footer}>
        <ButtonCom title="Next" onPress={moveOpt} />
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  conatiner: {
    flex:1,
    justifyContent: "space-between",
    paddingVertical: 35,
    paddingHorizontal:40
  },
  header: {
    gap: 50

  },
  footer: {
    alignItems: "center"
  },
  heading_container: {
   alignItems:"center"
  },
  input_container: {},
  description: {
    textAlign: "center",
    marginTop: 15,
    fontSize: 13,
    fontWeight: 400,

  },
  heading: {
    fontSize: 15,
    fontWeight: "bold",
    marginTop: 3
  },
  link_text: {
    color: "blue"
  },
  horizontel_line: {
    width: "100%",
    height: 2,
    backgroundColor: "green",
    alignItems:"center",
    marginTop:10
  },
  drop_menu:{
    flexDirection:"row",
    justifyContent:"space-between",
    alignItems:"center",
  },
  input_main:{
    flexDirection:"row",
    alignItems:"center",
    gap:20,
  },
  cuntory_code:{},
  input:{},
  code:{
    fontSize:20,
    fontWeight:"500",
    marginTop:10
  }
})

export default login