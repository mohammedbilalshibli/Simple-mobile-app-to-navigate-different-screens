import React from 'react';
import { View, Text } from 'react-native';
import { mockdata } from '../../data.js';

export default function MessMenuScreen() {
  const menu = mockdata.Messmenu;
  return (<View style={{backgroundColor:'lightgrey',height:'100%',width:'100%'}}><View style={{height:20}}></View>
    <View style={{ padding: 20 }}>
      <Text>Monday: {menu.Monday}</Text>
      <Text>Tuesday: {menu.Tuesday}</Text>
      <Text>Wednesday: {menu.Wednesday}</Text>
      <Text style={{ marginTop: 10 }}>Note: {menu.others}</Text>
    </View></View>
  );
}