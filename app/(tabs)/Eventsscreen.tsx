import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { mockdata } from '../../data.js';

export default function EventsScreen() {
  return (
      
    <View style={{backgroundColor:'white', height:'100%',width:'100%'}}>
      {mockdata.events.map((event, index) => (
        <View key={index} style={{ margin: 10, padding: 10, borderWidth: 1, backgroundColor:'#ffffff00'}}>
          <Text style={{color:'#14e714'}}> {event.Name}</Text>
          <Text style={{color:'#14e714'}}>ON  {event.Date}</Text>
          <Text style={{color:'#14e714'}}>AT  {event.Time}</Text>
        </View>
      ))}
    
      </View>
  );
}