import { Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import {useNavigation} from '@react-navigation/native'

const Signup = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.Container}>
      <View style={styles.secondContainer}>

        <Text style={styles.helloText}>Hello Beautiful</Text>
        <Text style={styles.SignupText}>Sign Up</Text>
        <Image
        source={require("../../assets/images/loginlogo.png")}
        style={{width:300, height:300}}
        resizeMode='contain'/>
      </View>
      <View style={styles.firstView}>
        <TextInput
        style={styles.TextInput}
        placeholder='Full Name'
        placeholderTextColor={"black"}/>
      

        <TextInput
        style={styles.TextInput2}
        placeholder='Email'
        placeholderTextColor={"black"}/>

        <TextInput
        style={styles.TextIn3}
        placeholder='Password'
        placeholderTextColor={"black"}/>
      </View>
      <View style={styles.secondView}>
        <Pressable style={styles.Pressable}
        onPress={()=>{
          navigation.navigate("Tour")
        }}>
          <Text style={styles.signTex}>Sign Up</Text>
        </Pressable>
      </View>
    

    </View>
  )
}

export default Signup

const styles = StyleSheet.create({
  Container:{
    flex:1
  },
  secondContainer:{
    justifyContent:'center',
    alignItems:'center',
    marginTop:"25%"
  },
  helloText:{
    color:"#2b1dacff",
    fontSize:20,
    fontWeight:'bold'
  },
  SignupText:{
    color:"#2b1dacff",
    fontSize:35,
    fontWeight:'bold'
  },
  firstView:{
    justifyContent:'center',
    alignItems:'center'
  },
  TextInput:{
    width:"90%",
    borderWidth:0.5,
    borderRadius:5,
    padding:15,
    marginTop:15
  },
  TextInput2:{
    width:"90%",
    borderWidth:0.5,
    borderRadius:5,
    padding:15,
    marginTop:15
  },
  TextIn3:{
    width:"90%",
    borderWidth:0.5,
    borderRadius:5,
    padding:15,
    marginTop:15
  },
  secondView:{
    justifyContent:'center',
    alignItems:'center',
    marginTop:20
  },
  Pressable:{
    width:"90%",
    borderRadius:15,
    padding:15,
    backgroundColor:"#2b1dacff"
  },
  signTex:{
    color:'white',
    marginLeft:"40%"
  },
  


})