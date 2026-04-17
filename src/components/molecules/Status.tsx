import { View, Text, FlatList, Image } from 'react-native'
import React from 'react'
import Card from '../atoms/Card'
import ImagesPath from '@/src/constants/ImagesPath'
import Feather from '@expo/vector-icons/Feather';
const Status = () => {
  const data = [{
    image: ImagesPath.dpz,
    name: "Amina",
    message: "10 minutes ago",

  },
  {
    image: ImagesPath.girls,
    name: "Hadia",
    message: "today,7:29am",
  },
  {
    image: ImagesPath.girl,
    name: "Iqra",
    message: "yesterday,11:11am",
  },

  ]
  return (

    <View>
      <View style={{ flexDirection: "row", gap:10, paddingVertical: 10, paddingHorizontal: 20 }}>
        <View>
          <Image style={{
          height: 50,
          width: 50,
          borderRadius: 30
        }} source={ImagesPath.logo} />

          <View style={{backgroundColor:"#008069",height:20,width:20, borderWidth:2,borderColor:"white", alignItems:"center", position:"absolute",bottom:0,right:0, borderRadius:10,}}>
            <Feather style={{textAlign:"center"}} name="plus" size={15} color="white" />
          </View>
       
        </View>
        <View style={{ flexDirection: "column" }}>
       <Text style={{fontSize:15,fontWeight:"bold"}}>My Status</Text>
        <Text>Top to add status update</Text>
        </View>
        
      </View>
      <FlatList data={data} renderItem={({ item }) => {
        return <Card name={item?.name} message={item?.message} image={item.image} />
      }} />

    </View>
  )
}

export default Status