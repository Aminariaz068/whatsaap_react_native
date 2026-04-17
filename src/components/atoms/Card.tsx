import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native'
import React from 'react'
import ImagesPath from '@/src/constants/ImagesPath'

const Card = ({name,image,message,time,number,righticon}:any) => {
  return (
    <TouchableOpacity  style={styles.container}>
        <View style={{flexDirection:"row",gap:10}}>
            <Image style={styles.Imagelogo} source={image} />
            <View>
                <Text style={{fontSize:15,fontWeight:"bold"}}>{name}</Text>
                <Text>{message}</Text>
            </View>
        </View>
        <View style={{alignItems:"flex-end"}}>
            <Text style={{color:"green"}}>{time}</Text>
            <View style={{backgroundColor:"green",alignItems:"center",borderRadius:"50%",width:20,}}>
                <Text>{number}</Text>
            </View>
            {righticon}
        </View>
    </TouchableOpacity>
  )
}
 const styles = StyleSheet.create({
    container:{
        paddingVertical:15,
        paddingHorizontal:20,
        flex:1,
        justifyContent:"space-between",
        flexDirection:"row"
    },
    Imagelogo:{
        height:40,
        width:40,
        borderRadius:30
    }
 })

export default Card