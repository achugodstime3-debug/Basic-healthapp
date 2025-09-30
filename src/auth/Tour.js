import { Image, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import {useNavigation}  from  '@react-navigation/native'

const Tour = () => {
    const navigation = useNavigation();
  return (
    <View style={styles.Container}>
        <View style={styles.secondContainer}>

            <TouchableOpacity style={styles.TouchableOpacity}
            onPress={()=>{
                navigation.navigate("Tour2")
            }}>
            <Image
            source={require("../../assets/images/tourlogo3.png")}
            style={{width:345, height:350}}
            resizeMode='contain'/>
            </TouchableOpacity>
            <Text style={styles.informText}>Discover Top Doctors</Text>
        </View>
        <View style={styles.fistView}>
            <Text style={styles.awareText}>welcome to my app your need will </Text>
            <Text style={styles.awareText}>be met by all possible means huthdjvjf dskkjvz vzkjh</Text>
            <Text style={styles.awareText}>dfgvasyua yrfg87tw 8owt8go qgiuwhugoasd fausha iwywoauf</Text>
            <Text style={styles.awareText}>shfv bhfvb ashvbuas yrfwiqir faljfnaa</Text>
        </View>
        <View style={styles.lastView}>
            <Pressable style={styles.Pressable}
            onPress={()=>{
                navigation.navigate("Home")
            }}>
                <Text style={styles.skipText}>Skip Tour</Text>
            </Pressable>
        </View>
      
    </View>
  )
}

export default Tour

const styles = StyleSheet.create({
    Container:{
        flex:1
    },
    secondContainer:{
        justifyContent:'center',
        alignItems:'center',
        marginTop:"30%"
    },informText:{
        color:"#2b1dacff",
        fontSize:35,
        fontWeight:'bold',
        marginTop:20,
        
    },
    fistView:{
        justifyContent:'center',
        alignItems:'center',
        marginTop:15
    },
    awareText:{
        color:"#2b1dacff",
        marginBottom:5

    },
    lastView:{
        justifyContent:'center',
        alignItems:"center",
        marginTop:"10%"
    },
    skipText:{
        color:"#2b1dacff",
        fontWeight:'bold',
        fontSize:20
    }
})