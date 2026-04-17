import { View, Text,FlatList } from 'react-native'
import React from 'react'
import Card from '../atoms/Card'
import ImagesPath from '@/src/constants/ImagesPath'
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import Ionicons from '@expo/vector-icons/Ionicons';

const Callspage = () => {
 const data = [{
    image:ImagesPath.girls,
    name:"Amina",
    message:"Today,3:04 am",
    righticon:<FontAwesome5 name="video" size={24} color="#008069" />
},
{
    image:ImagesPath.girl,
    name:"Hadia",
    message:"25 aprill,9:06 pm",
    righticon:<Ionicons name="call" size={24} color="#008069" />
},
{
    image:ImagesPath.dpz,
    name:"api",
    message:"4 may 3:06 pm",
    righticon:<FontAwesome5 name="video" size={24} color="#008069" />
}
]
  return (
    <View>
      <FlatList data={data}  renderItem={({item})=>{
      return <Card name={item?.name} message={item?.message} image={item.image }
      righticon={item?.righticon}
      />
    }}/>
    </View>
  )
}


export default Callspage