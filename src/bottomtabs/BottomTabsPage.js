import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from '../auth/Home'
import Hospital from '../bottomtabs/bottomtabScreens/Hospital'
import Settings from '../bottomtabs/bottomtabScreens/Settings'
import Notification from '../bottomtabs/bottomtabScreens/Notification'
import {AntDesign, FontAwesome, Ionicons, Feather} from '@expo/vector-icons'


const Tab = createBottomTabNavigator();

const BottomTabsPage = () => {
  return (
    <Tab.Navigator
    screenOptions={{
        headerShown:false
    }}
    >
    <Tab.Screen name="Home" component={Home}
    options={{
        tabBarIcon:(({focused})=>
            
           <AntDesign name='home' size={25}/>
    
    )
    }}
    />
    <Tab.Screen name="hospital" component={Hospital}
    options={{
        tabBarIcon:(({focused})=>
        
        <FontAwesome name='hospital-o' size={25}/>
        )
    }}/>
    <Tab.Screen name="notification" component={Notification}
    options={{
        tabBarIcon:(({focused})=>
        
        <Ionicons name='notifications-outline' size={25}/>
        )
    }} />
    <Tab.Screen name="Settings" component={Settings}
    options={{
        tabBarIcon:(({focused})=>
        
        <Feather name='settings' size={25}/>
        )
    }} />
    </Tab.Navigator>
  );
}

export default BottomTabsPage

const styles = StyleSheet.create({})