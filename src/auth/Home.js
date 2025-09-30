import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import {useNavigation}  from '@react-navigation/native'

const Home = () => {
    const navigation = useNavigation();
  return (
    <View style={styles.Container}>
    <View style={styles.secondContainer}>
        <Text style={styles.hiText}>Hi Julia!</Text>

        <Image
        source={require("../../assets/images/imagelogo.png")}
        style={{width:30, height:30}}
        resizeMode='contain'/>
    </View>
    <View style={styles.thirdView}>
        <Text style={styles.chartText}>Your Diet Chart</Text>

        <Image
        source={require("../../assets/images/diestlogo.png")}
        style={{width:144, height:108}}
        resizeMode='contain'/>
    </View>
    <View style={styles.fourthView}>
        <TouchableOpacity style={styles.Touchable}
        onPress={()=>{
            navigation.navigate("Medicalhistory")
        }}>
            <Text style={styles.chartText}>Medical History</Text>
        </TouchableOpacity>
        <Image
        source={require("../../assets/images/medicahistorylogo.png")}
        style={{width:100, height:120}}
        resizeMode='contain'/>
    </View>
    <View style={styles.fifthView}>
        <Text style={styles.chartText}>Lab Results</Text>
        <Image
        source={require("../../assets/images/resultlogo.png")}
        style={{width:100, height:120}}
        resizeMode='contain'/>
    </View>
    <View style={styles.sixthView}>
        <Text style={styles.chartText}>Online Chart</Text>
        <Image
        source={require("../../assets/images/onlinchatlogo.png")}
        style={{width:100, height:120}}
        resizeMode='contain'/>
    </View>
    <View style={styles.seventhView}>
        <Text style={styles.chartText}>Online Chart</Text>
        <Image
        source={require("../../assets/images/findingyourselflogo.png")}
        style={{width:100, height:120}}/>
    </View>
    </View>
  )
}

export default Home

const styles = StyleSheet.create({
    Container:{
        flex:1
    },
    secondContainer:{
        justifyContent:'center',
        alignItems:'flex-end',
        marginTop:"20%",
        flexDirection:'row',
        marginLeft:"10%"
    },
    hiText:{
        color:"#2b1dacff",
        fontSize:30,
        fontWeight:'bold',
        marginRight:"50%"
    },
    thirdView:{
        justifyContent:'center',
        alignItems:'center',
        backgroundColor:"#e9dce9ff",
        flexDirection:'row',
        borderRadius:15,
        width:"95%",
        marginLeft:10,
        marginTop:"8%"
    },
    chartText:{
        color:"#2b1dacff",
        fontSize:20,
        fontWeight:'bold',
        marginRight:"20%"
    },
    fourthView:{
       justifyContent:'center',
        alignItems:'center',
        backgroundColor:"#e9dce9ff",
        flexDirection:'row',
        borderRadius:15,
        width:"95%",
        marginLeft:10,
        marginTop:"5%"
    },
    fifthView:{
        justifyContent:'center',
        alignItems:'center',
        backgroundColor:"#e9dce9ff",
        flexDirection:'row',
        borderRadius:15,
        width:"95%",
        marginLeft:10,
        marginTop:"5%"
    },
    sixthView:{
         justifyContent:'center',
        alignItems:'center',
        backgroundColor:"#e9dce9ff",
        flexDirection:'row',
        borderRadius:15,
        width:"95%",
        marginLeft:10,
        marginTop:"5%"
    },
    seventhView:{
        justifyContent:'center',
        alignItems:'center',
        backgroundColor:"#e9dce9ff",
        flexDirection:'row',
        borderRadius:15,
        width:"95%",
        marginLeft:10,
        marginTop:"5%" 
    }
})