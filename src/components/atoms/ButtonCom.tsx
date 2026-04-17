import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'
import { Background } from '@react-navigation/elements'

const ButtonCom = ({title,onPress}:any) => {
  return (
    <TouchableOpacity style = {styles.butonContainer} activeOpacity={0.8} onPress={onPress}>
      <Text style ={styles.button_text}>{title}</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
    butonContainer :{
        backgroundColor:"blue",
        width:"80%",
        paddingVertical:10,
        paddingHorizontal:10,
        borderRadius:10,
        marginTop: 30,
    },
    button_text:{
        color:"white",
        textAlign:"center"
    }
})
export default ButtonCom