import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function LostAndFoundScreen() {
  return (
    <View style={styles.center}>
      <Text style={{color:'yellow'}}>Timetable (Coming Soon)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});