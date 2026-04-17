import { View, Text, StyleSheet, Image, Button } from 'react-native'
import React, { useEffect } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import ImagesPath from '@/src/constants/ImagesPath'
import ButtonCom from '@/src/components/atoms/ButtonCom'
import { router } from 'expo-router'

const TermsAgree = () => {
    
    const onagree =()=>{
    router.push("/(auth)/login")
    }

    
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.wellcom}>Wellcom To WattsApp</Text>
                <Image style={styles.image} source={ImagesPath.Wellcom} />
                <Text style ={styles.read_text}>Read our <Text style={styles.link_text}>Privcy Policy</Text> Tap 
                 "Agree and Continue" to Accept The <Text style={styles.link_text}>Team of Services</Text> </Text>

                 <ButtonCom title ="Agree And Continue"  onPress ={onagree} />
            </View>
            <View style={styles.footer}>
                <Text>From</Text>
                <Text>FaceBook</Text>
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        justifyContent: "space-between",
        flex: 1,
        paddingVertical: 50,
        backgroundColor: "white"
    },
    header: {
        alignItems: "center",

    },
    footer: {
        alignItems: "center",

    },
    wellcom: {
        fontSize: 20,
        fontWeight: "bold"
    },
    image: {
        borderRadius: 50,
        marginTop: 15,

    },
    link_text: {
        color: "blue"
    },
    read_text:{
        marginTop:20,
        alignItems :"center",
        textAlign:"center",
        marginStart:10
    }
})

export default TermsAgree