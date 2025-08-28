
import React from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { fixtures } from '../utils/mockData';

export default function FixtureScreen({ onFixtureSelect }) {
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 22, marginBottom: 20 }}>Select a Fixture</Text>
      <FlatList
        data={fixtures}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => onFixtureSelect(item)}
            style={{ padding: 15, borderWidth: 1, marginBottom: 10, borderRadius: 8 }}
          >
            <Text>{item.home} vs {item.away}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
