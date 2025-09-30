import { FlatList, Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import {Entypo} from '@expo/vector-icons'

const flatData = [
 {
  id:1,
  name:"",

  image:require('../../../assets/images/icon.png'),
  notifyFrom: 'doctor'
 },
 {
  id:2,
  name:"",
  
   image:require('../../../assets/images/icon.png'),
    notifyFrom: 'patient'
 },
 {
  
  id:3,
  name:"",
  
  image:require('../../../assets/images/icon.png'),
   notifyFrom: 'hospital'
 },

{
  id:4,
  name:"",
   notifyFrom: 'resident'
}

]


const Notification = () => {

  const renderName = ({item})=>{
    return (
      <View style={styles.renderCard}>
         {/* <Image source={item.image} style={{width:100, height:100}}/> */}
        <View style={{flexDirection:'row'}}>
          {
            item.notifyFrom === "hospital" &&(
              <>
              <Entypo name="dot-single" size={40} color="blue"/>
              </>
            )
          }
            {
            item.notifyFrom === "resident" &&(
              <>
              <Entypo name="dot-single" size={40} color="red"/>
              </>
            )
          }
          {
             item.notifyFrom === "doctor" &&(
              <>
              <Entypo name="dot-single" size={40} color="green"/>
              </>
            )
          }
          {
             item.notifyFrom === "patient" &&(
              <>
              <Entypo name="dot-single" size={40} color="purple"/>
              </>
            )
          }
           <View>
        <Text style={styles.NotificationText}>Notification{item.name}</Text>
        <Text style={styles.loremText}>{item.age} ademitionddshahahfhvahdvahscvas</Text>
        <Text style={styles.loremText}>{item.age} ademitionddshahahfhvahdvahsc hfvhahd</Text>
           </View>

        </View>
       
       
      </View>
    )
  }
  return (
    <View style={styles.Container}>
      <View style={styles.secondContainer}>
        <Text style={styles.notifyText}>Notification</Text>
      </View>
    
    <FlatList
    data={flatData}
    keyExtractor={(item)=>item.id}
    renderItem={renderName}
    />
     </View>
  )
}

export default Notification

const styles = StyleSheet.create({
  Container:{
    flex:1
  },
  secondContainer:{
    justifyContent:'flex-start',
    alignItems:'center',
    marginTop:"20%"
  },
  notifyText:{
    color:"#432C82",
    fontSize:35,
    fontWeight:'bold',
    marginRight:"45%",
    fontStyle:"normal",
    marginLeft:20
  },
  renderCard:{
    borderWidth:4,
    borderColor:"#EDECF4",
    alignItems:'center',
    justifyContent:'space-between',
    marginRight:30,
    marginLeft:25,
    marginTop:20,
    padding:20,
    borderRadius:20,
    flexDirection:'row',
  },
  NotificationText:{
    color:"#432C81",
    padding:5,
    fontSize:20,
  
    
    
  },
  loremText:{
    color:"#7B6BA8",
    marginRight:40
  }
})