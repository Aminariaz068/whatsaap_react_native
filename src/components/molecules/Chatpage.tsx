import { View, Text, FlatList } from 'react-native'
import React from 'react'
import Card from '../atoms/Card'
import ImagesPath from '@/src/constants/ImagesPath'

const Chatpage = () => {

  const data = [{
    image:ImagesPath.girl,
    name:"Amina",
    message:"Hello kiya hal hain",
    time:"12:04 am",
    number:1,
},
{
    image:ImagesPath.dp,
    name:"Hadia",
    message:"or batao yar",
    time:"1:04 pm",
    number:2,
},
{
    image:ImagesPath.girls,
    name:"Iqra",
    message:"Hahahahahaha",
    time:"2:09 am",
    number:3,
},
{
    image:ImagesPath.dpz,
    name:"api",
    message:"Hello kiya hal hain",
    time:"9:34 pm",
    number:1,
}
]
  return (
    <FlatList data={data}  renderItem={({item})=>{
      return <Card name={item?.name} message={item?.message} image={item.image } time={item.time} number={item.number}/>
    }}/>
  )
}

export default Chatpage