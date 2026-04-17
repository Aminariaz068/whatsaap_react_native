import { View, Text, StyleSheet, Image, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import ImagesPath from '@/src/constants/ImagesPath'
import { router } from 'expo-router'

const Auth = () => {
    const [isloading, setisloading] = useState(false)
    const  navigate_to_welcom =()=>{
      router.push("/(auth)/terms_agree")
    };
     useEffect(()=>{
      setTimeout(navigate_to_welcom,3000)
 })
    useEffect(()=>{
      setTimeout(() => {
       setisloading(true)
      }, 2000);
    },[])
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}></View>
            <View style={styles.body}>
                <Image style={styles.logo} source={ImagesPath.logo} />
                <Text style={styles.text}>Whatsapp</Text>
            </View>
            <View style={styles.footer}>
            {
                isloading ? (<>
                    <ActivityIndicator size={35} color={"green"} />
                    <Text style={styles.loading}>Loading</Text>
                </>) :
                    (<>
                        <Text>From</Text>
                        <Text>FaceBook</Text>
                    </>)
            }
            </View>

        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        justifyContent: "space-between",
        flex: 1,
        alignItems: "center",
        padding: 40

    },
    header: {

    },
    body: {
        alignItems: "center"

    },
    footer: {
        alignItems: "center",
    },
    logo: {
        height: 60,
        width: 60
    },
    text: {
        marginTop: 20,
        fontSize: 20,
        fontWeight: "500",

    },
    loading:{
        color:"green",
        marginTop:5,

    }

})

export default Auth