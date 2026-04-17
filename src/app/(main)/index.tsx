import { View, Text, Switch, StyleSheet, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Chatpage from '@/src/components/molecules/Chatpage'
import Status from '@/src/components/molecules/Status'
import Callspage from '@/src/components/molecules/Callspage'
import Feather from '@expo/vector-icons/Feather';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';




const Main = () => {
  const [currentPage, setcurrentPage] = useState("chat");
  const ActivePage = () => {
    switch (currentPage) {
      case "chat":
        return <Chatpage />;
      case "status":
        return <Status />;
      case "calls":
        return <Callspage />;
      default:
        return <Chatpage />;
    }

  };

  const Whatsapbar = () => {
    return (
      <SafeAreaView style={{backgroundColor:"#008069", flexDirection:"row", justifyContent:"space-between" , paddingHorizontal:20,paddingVertical:20}}>
        <View>
          <Text style={{fontWeight:"bold",fontSize:20,color:"white"}}>Whatsapp</Text>
        </View>
        <View style={{flexDirection:"row"}}>
          <Feather name="search" size={30} color="white" />
          <MaterialCommunityIcons name="dots-vertical" size={30} color="white" />

        </View>
      </SafeAreaView>
    )

  }
  return (
    <SafeAreaView style={styles.container}>
      <Whatsapbar />
      <View style={styles.Topbarcontainer}>{
        ["chat", "status", "calls"].map((item, index) => {
          return (
            <TouchableOpacity key={index} onPress={() => setcurrentPage(item)} style={[styles.topbarbutton, item == currentPage && { borderColor: "white" }]}>
              <Text style={{ color: "white", fontSize: 15, fontWeight: 'bold', textTransform: "uppercase" }}>{item}</Text>
            </TouchableOpacity>
          )
        })
      }
      </View>
      {ActivePage()}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  Topbarcontainer: {
    flexDirection: 'row',
    justifyContent: "space-between",
    paddingHorizontal: 20,
    backgroundColor: "#008069",
    gap: 10
  },
  topbarbutton: {
    alignItems: "center",
    flex: 1,
    borderBottomWidth: 3,
    paddingBottom: 10,
    borderColor: "#008069"

  }
})

export default Main