import { Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import {AntDesign, Ionicons,MaterialIcons, Entypo} from '@expo/vector-icons'

const Settings = () => {
  return (
    <View style={styles.Container}>
        <View style={styles.secondContainer}>
          <Text style={styles.SettingsText}>Settings</Text>

          <Image
          source={require("../../../assets/images/settingslogo.png")}
          style={{width:122, height:122}}
          resizeMethod='contain'/> 

          <Text style={styles.nameText}>Julia Mario</Text> 
          <Text>juliamario34@gmail.com</Text>
        </View>


        <View style={styles.firstView}>
            <View style={{flexDirection:'row', marginLeft:20}}>
             <AntDesign name='user' size={30}/>  
             <Text style={styles.actionText}>Account</Text>
            </View>
            <Pressable style={{marginRight:20}}>
        <AntDesign name='right' size={30}/>
            </Pressable>
        </View>

     <View style={styles.secondView}>
            <View style={{flexDirection:'row', marginLeft:20}}>
             <Ionicons name='notifications-outline' size={30}/>  
             <Text style={styles.actionText}>Notification</Text>
            </View>
            <Pressable style={{marginRight:20}}>
        <AntDesign name='right' size={30}/>
            </Pressable>
        </View>

        
        <View style={styles.thirdView}>
            <View style={{flexDirection:'row', marginLeft:20}}>
                <AntDesign name='eye' size={30}/>
                <Text style={styles.actionText}>Appearance</Text>
            </View>
            <Pressable style={{marginRight:20}}>
                <AntDesign name='right'size={30}/>
            </Pressable>
        
        </View>
        <View style={styles.fourthView}>
            <View style={{flexDirection:'row', marginLeft:20}}>
                 <MaterialIcons name='security' size={30}/>
                 <Text style={styles.actionText}>Privacy & Security</Text>
            </View>
              <Pressable style={{marginRight:20}}>
                  <AntDesign name='right' size={30}/>
              </Pressable>
            
        </View>
        <View style={styles.sixthView}>
            <View style={{flexDirection:'row', marginLeft:20}}>
                <AntDesign name='sound' size={30}/>
                <Text style={styles.actionText}>Sound</Text>
            </View>
            <Pressable style={{marginRight:20}}>
                <AntDesign name='right' size={30}/>
            </Pressable>
        </View>
        <View style={styles.seventhView}>
            <View style={{flexDirection:'row', marginLeft:20}}>
                <Entypo name='globe' size={30}/>
                <Text style={styles.actionText}>Language</Text>
            </View>
            <Pressable style={{marginRight:20}}>
                <AntDesign name='right' size={30}/>
            </Pressable>

        </View>
    </View>
  )
}

export default Settings

const styles = StyleSheet.create({
    Container:{
        flex:1
    },
    secondContainer:{
        justifyContent:'center',
        alignItems:'center',
        marginTop:"15%",
       
    },
    SettingsText:{
        color:"#2b1dacff",
        fontSize:30,
        fontWeight:'bold',
         marginRight:"50%",
         marginBottom:10
    },
    nameText:{
        color:"#2b1dacff",
        fontSize:30,
        fontWeight:'bold',
        marginTop:10
    },
    firstView:{
        flexDirection:'row',
        // padding:10,
        justifyContent:"space-between",
        // alignItems:"flex-end",
        // width:"40%",
    
        
    },
    TextInput:{
        width:"80%",
    },
    secondView:{
           flexDirection:'row',
        // padding:10,
        justifyContent:"space-between",
        // alignItems:"flex-end",
        // width:"40%",
        marginTop:20
    
    },
    thirdView:{
         flexDirection:'row',
        // padding:10,
        justifyContent:"space-between",
        // alignItems:"flex-end",
        // width:"40%",
        marginTop:20
    },
    fourthView:{
         flexDirection:'row',
        // padding:10,
        justifyContent:"space-between",
        // alignItems:"flex-end",
        // width:"40%",
        marginTop:20
    },

     sixthView:{
        flexDirection:'row',
        // padding:10,
        justifyContent:"space-between",
        // alignItems:"flex-end",
        // width:"40%",
        marginTop:20,
     },
     seventhView:{
        flexDirection:'row',
        // padding:10,
        justifyContent:"space-between",
        // alignItems:"flex-end",
        // width:"40%",
        marginTop:20,
     },

    actionText:{
        color:"#2b1dacff",
        marginLeft:15,
        marginTop:10
    }
})