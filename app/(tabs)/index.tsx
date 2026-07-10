import React from 'react';
import { ScrollView, View, StyleSheet ,Text,Image} from 'react-native';
import{SafeAreaView} from 'react-native-safe-area-context';
import { mockdata } from '../../data.js'; // Note the '../' to go up one folder
import ActionTile from '../../components.js';
import {router} from 'expo-router';

export default function HomeScreen() {
  console.log("DEBUG:Is mockdata defined?",mockdata);
  return (<SafeAreaView style={{flex:1,backgroundColor:'yellow'}}>
      <ScrollView style={styles.container}>
        {/* ProfileHeader and HighlightCard components go here */}
        <View style={styles.section}>
          <Image source={require('../../log.jpeg')} style={{width:100, height:100}}/>
          <View>
          <Text style={styles.headerText}>{mockdata.student.Name}</Text>
          <Text>{mockdata.student.department}</Text>
          <Text>USN: {mockdata.student.USN}</Text>
          </View>
        </View>
        <View style={styles.highlightSection}>
          <Image source={require('../../image.jpeg')}  style={{width:'100%',height:100}}/>
          <Text style={styles.highlightTitle}>Highlights</Text>
          <Text style={{color:'red',textAlign:'center'}}>Event: {mockdata.Highlights.Name}</Text>
          <Text style={{color:'red',textAlign:'center'}}>Date: {mockdata.Highlights.Date}</Text>
        </View>
        <View style={styles.grid}>
          {mockdata.actions.map((item) => (
            <ActionTile 
              key={item.id} 
              label={item.label} 
              onPress={() => router.push(item.screenName)} 
            />
          ))}
        </View>
      </ScrollView>
      </SafeAreaView>
    
  );
}

const styles = StyleSheet.create({ 
  section: {flexWrap:'wrap',flexDirection:'row', padding: 20, backgroundColor: '#ffffffbe', marginBottom: 10 },
    container: { flex: 1, backgroundColor: '#04ff00' },
  headerText: { fontSize: 20, fontWeight: 'bold' },
  highlightSection: { padding: 20, backgroundColor: '#ffffff00', margin: 10, borderRadius: 10,width:'100%',borderWidth:1 },
  highlightTitle: { fontWeight: 'bold', marginBottom: 5,color:'#4abd82',textAlign:'center' },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    padding: 10,
    margin:10,
    },
})