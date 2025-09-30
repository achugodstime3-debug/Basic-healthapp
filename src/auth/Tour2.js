import { Image, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'

const Tour2 = () => {
    const navigation = useNavigation();
  return (
    <View style={styles.Container}>
        <View style={styles.secondContainer}>
            <TouchableOpacity style={styles.TouchableOpacity}
            onPress={()=>{
                navigation.navigate("Tour3");
            }}>
              <Image
            source={require("../../assets/images/tour4logo.png")}
            style={{width:350, height:350}}
            resizeMode='contain'/>  
            </TouchableOpacity>
            <Text style={styles.askText}>Ask a Doctor Online</Text>
        </View>
        <View style={styles.firstView}>
        <Text style={styles.awareText}>welcome to my app your need will </Text>
        <Text style={styles.awareText}>be met by all possible means huthdjvjf dskkjvz vzkjh</Text>
        <Text style={styles.awareText}>dfgvasyua yrfg87tw 8owt8go qgiuwhugoasd fausha iwywoauf</Text>
        <Text style={styles.awareText}>shfv bhfvb ashvbuas yrfwiqir faljfnaa man</Text>
        </View>
        <View style={styles.lastView}>
            <Pressable style={styles.Pressable}
            onPress={()=>{
                navigation.navigate("Home")
            }}>
                <Text style={styles.skipTex}>Skip Tour</Text>
            </Pressable>
        </View>
    </View>
  )
}

export default Tour2

const styles = StyleSheet.create({
    Container:{
        flex:1
    },
    firstView:{
        justifyContent:'center',
        alignItems:'center',
        marginTop:"10%"
    },
    secondContainer:{
        justifyContent:'center',
        alignItems:'center',
        marginTop:"30%"
    },
    awareText:{
        color:"#2b1dacff",
        marginBottom:5,
        
    },
    askText:{
       color:"#2b1dacff",
       fontSize:40,
       fontWeight:'bold',
       
    },
    lastView:{
        justifyContent:'center',
        alignItems:'center',
        
    },
    skipTex:{
        color:"#2b1dacff",
        fontSize:20,
        fontWeight:'bold',
        marginTop:20
    }
})