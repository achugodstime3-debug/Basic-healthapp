import { Image, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
import {useNavigation} from  '@react-navigation/native'


const Signin = () => {
 const navigation = useNavigation(); 
  return (
    <View style={styles.Container}>
      <View style={styles.secondContainer}>
        <Text style={styles.welcomText}>Welcome back</Text>
        <Text style={styles.loginText1}>Login</Text>
        <Image
        source={require('../../assets/images/loginlogo.png')}
        style={{width:300, height:300}}
        resizeMode='contain'/>
      </View>
      <View style={styles.firstView}>
        <TextInput
        style={styles.TextInput}
        placeholder='Email'
        placeholderTextColor={"black"}/>

        <TextInput
         style={styles.TextIn}
        placeholder='password'
        placeholderTextColor={"black"}/>
      </View>
      <TouchableOpacity>
        <Text style={styles.forgotText}>forgot password</Text>
      </TouchableOpacity>
      <View  style={styles.lastView}>
        <Pressable style={styles.Pressable}
        onPress={()=>{
          navigation.navigate("bottomtabs")
        }} >
          <Text style={styles.loginText}>Login</Text>
        </Pressable>
      </View>
      <View style={styles.signupView}>
        <Text>You don't have an account?</Text>
        <Pressable style={styles.press2}
        onPress={()=>{
          navigation.navigate("Signup")
        }}>
          <Text style={styles.signupText}>Sign up</Text>
        </Pressable>
        
      </View>
    </View>
  )
}

export default Signin

const styles = StyleSheet.create({
    Container:{
        flex:1
    },
    secondContainer:{
        justifyContent:'center',
        alignItems:'center',
        marginTop:"30%"
    },
    welcomText:{
        color:"#2b1dacff",
        fontWeight:'bold'
    },
    loginText1:{
        color:"#2b1dacff",
        fontSize:30,
        fontWeight:'bold'
    },
    firstView:{
        justifyContent:'center',
        alignItems:'center',
        marginTop:20,
        
    },
    TextInput:{
    padding:17,
    borderRadius:10,
    width:"90%",
    borderWidth:0.5,
    // borderColor:'blue'
    },
    TextIn:{
    padding:17,
    borderRadius:10,
    width:"90%",
    borderWidth:0.5,
    // borderColor:'blue',
    marginTop:13
    },
    forgotText:{
      color:"#2b1dacff",
      marginTop:5,
      marginLeft:"70%"
    },
    lastView:{
      justifyContent:'center',
      alignItems:'center',
      marginTop:15
    },
    Pressable:{
      backgroundColor:"#2b1dacff",
      width:"90%",
      borderRadius:15,
      marginTop:10,
      padding:15

    },
    loginText:{
      color:'white',
      marginLeft:"44%"
    },
    signupView:{
      flexDirection:'row',
      marginTop:20,
      marginLeft:"20%"
    },
    signupText:{
      color:"#2b1dacff",
      paddingLeft:10
    }
})