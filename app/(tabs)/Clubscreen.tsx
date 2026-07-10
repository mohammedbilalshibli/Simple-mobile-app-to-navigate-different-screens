import React from 'react';
import { View, Text } from 'react-native';
import { mockdata } from '../../data.js';

export default function ClubsScreen() {
  return (<View style={{ flex: 1 ,backgroundColor:'white'}}> {/* The parent MUST have flex: 1 */}
      <View style={{ height: 20 }} />
      <View style={{ padding: 20 }}>
        <Text style={{ fontWeight: 'bold', color: 'blue' }}>
          The clubs you have joined
        </Text>
        {mockdata.club.map((clubName, index) => (
          <Text key={index} style={{ fontSize: 18, marginBottom: 10, color: '#0f28e8' }}>
            {clubName}
          </Text>
        ))}
      </View>
    </View>
  );
}