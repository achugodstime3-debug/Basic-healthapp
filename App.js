import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Welcomescreen from './src/auth/Welcome'
import Login  from  './src/auth/Signin'
import Signup from  './src/auth/Signup'
import  Home from   './src/auth/Home'
import BottomTabsPage from './src/bottomtabs/BottomTabsPage'
import Tour from   './src/auth/Tour'
import Tour2 from  './src/auth/Tour2'
import Tour3 from  './src/auth/Tour3'
import Medicalhistory from './src/bottomtabs/bottomtabScreens/Medicalhistory1'




const Stack = createNativeStackNavigator();
const App = () => {
 return (
    <Stack.Navigator 
    screenOptions={{headerShown:false}}
    initialRouteName='Welcome'
    >
      <Stack.Screen name="Welcome" component={Welcomescreen} />
      <Stack.Screen name="bottomtabs" component={BottomTabsPage} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Signup" component={Signup} />
      <Stack.Screen name="Tour" component={Tour} />
       <Stack.Screen name="Tour2" component={Tour2} />
      <Stack.Screen name="Tour3" component={Tour3} />
      <Stack.Screen name="Medicalhistory" component={Medicalhistory} />
    </Stack.Navigator>
  );
}

export default App

const styles = StyleSheet.create({})