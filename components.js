import react from 'react';
import {TouchableOpacity, Text, StyleSheet } from 'react-native';
const ActionTile=({label,onPress})=>{
    return(
        <TouchableOpacity style={styles.title} onPress={onPress}>
            <Text style={styles.label}>{label}</Text>
        </TouchableOpacity>
    );
};
const styles=StyleSheet.create({
    title:{
        paddingHorizontal:20,
        height:40,
        backgroundColor:'black',
        justifycontent:'center',
        alignItems:'right',
        margin:10,
        borderradius:10,
        elevation:3,
        shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84
    },
    label:{
        fontWeight:'bold',
        fontSize:16,
        color:'red'
    },
});
export default ActionTile;