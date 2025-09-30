import { Image, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';



const Welcome = () => {
    const navigation = useNavigation();
  return (
    <View style={styles.Container}>
        <View style={styles.seconContainer}>

            <Text style={styles.welcomeText}>Welcome to </Text>
            <Text style={styles.safeText}>Self Care</Text>
            <Image
            source={require('../../assets/images/loginlogo.png')}
            style={{width:300, height:300}}
            resizeMode='contain'/>
        </View>
        <View style={styles.firstView}>
        <Pressable style={styles.Pressable}
        onPress={()=>{
            navigation.navigate("Signup")
        }}>
        <Text style={styles.entryText}>Sign up</Text>
        
        </Pressable>

        <Pressable style={styles.press2}
        onPress={()=>{
            navigation.navigate("Login")
        }}>
        <Text style={styles.loginText}>Login</Text>
        </Pressable>
        </View>
    </View>
  )
}

export default Welcome

const styles = StyleSheet.create({
    Container:{
        flex:1
    },
    seconContainer:{
        justifyContent:'center',
        alignItems:'center',
        marginTop:"30%"
    },
    safeText:{
        color:"#2b1dacff",
        fontSize:35,
        fontWeight:'bold'
    },
    welcomeText:{
        color:"#2b1dacff",
        fontSize:20
    },
    firstView:{
        justifyContent:'center',
        alignItems:'center',
        marginTop:"10%"
    },
    Pressable:{
        backgroundColor:"#2b1dacff",
        width:"90%",
        borderRadius:15,
        marginTop:10,
        padding:15
    },
    press2:{
        backgroundColor:'white',
        borderWidth:2,
        width:"90%",
        borderRadius:15,
        marginTop:10,
        padding:15,
        borderColor:"#2b1dacff"
    },
    entryText:{
        color:'white',
        marginLeft:"42%"
    },
    loginText:{
        color:"#2b1dacff",
        marginLeft:"42%"
    }
})