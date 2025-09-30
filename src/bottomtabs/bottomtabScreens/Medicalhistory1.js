import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useActionState } from 'react'
import { useNavigation } from '@react-navigation/native'
import{FontAwesome} from '@expo/vector-icons'

const flatData = 
[
{
id:1,
name:"Today",
Text: ""

},
{
id:2,
name:"Yesterday",
Text: ""

},
{
id:3,
name:"Wed 7 Nov",
Text: ""
},
{
id:4,
name:"thus 8 nov", 
Text: ""   
},
{
id:5,
name:"fri 9 nov",
Text: ""
   
}
]


const Medicalhistory1 = () => {
    const renderName = ({item})=>{
        return (
            <View style={styles.rendercard}>
                <View>
                <Text style={styles.itemname}>{item.name}</Text>
                <Text style={styles.itemText}>lorem ipso gasgdcygjgfagsh gqergdgsq{item.Text}</Text>
                
                <Text>{item.age}</Text>
                </View>
                

            </View>
        )
    }
    const navigation = useNavigation();
  return (
    <View style={styles.Container}>
        <View style={styles.arrowview}>
            <Pressable style={styles.Pressable}
        onPress={()=>{
            navigation.goBack()
        }}>
            <FontAwesome name='long-arrow-left' size={30}/>
        </Pressable>
        </View>
        <View style={styles.secondContainer}>
             <Text style={styles.medText}>Medical History</Text>
             <Image
             source={require('../../../assets/images/medicahistorylogo.png')}
             style={{width:100, height:120}}
             resizeMode='contain'/>
        </View>
     <FlatList
     data={flatData}
     keyExtractor={(item)=>item.id}
     renderItem={renderName}/>

    </View>
  )
}

export default Medicalhistory1

const styles = StyleSheet.create({
    Container:{
        flex:1
    },
    arrowview:{
        marginTop:30,
        marginLeft:20
    },
    secondContainer:{
        // flexDirection:'row',
        // justifyContent:'center',
        // alignItems:'center',
        // borderColor:"#e9dce9ff",
        // width:"90%"
        justifyContent:'space-between',
        alignItems:'center',
        backgroundColor:"#cac4e9ff",
        flexDirection:'row',
        borderRadius:15,
        width:"95%",
        marginLeft:10,
        marginTop:"5%"
        
    },
    medText:{
        fontSize:30,
        fontWeight:'bold',
        color:"#432C81",
        margin:20
    },
    rendercard:{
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
    itemname:{
        color:"#432C81",
        fontSize:17,
        fontStyle:'italic'
    },
    itemText:{
        color:"#7B6BA8"
    }
})