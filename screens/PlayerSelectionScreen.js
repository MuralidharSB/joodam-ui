
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, Alert } from 'react-native';
import { teamPlayers } from '../utils/mockData';

export default function PlayerSelectionScreen({ fixture }) {
  const [selectedPlayers, setSelectedPlayers] = useState([]);
  const allPlayers = [...teamPlayers[fixture.home], ...teamPlayers[fixture.away]];

  const togglePlayer = (player) => {
    if (selectedPlayers.includes(player)) {
      setSelectedPlayers(selectedPlayers.filter((p) => p !== player));
    } else if (selectedPlayers.length < 6) {
      setSelectedPlayers([...selectedPlayers, player]);
    } else {
      Alert.alert('Limit Reached', 'You can only pick 6 players');
    }
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 22, marginBottom: 10 }}>Select 6 Players</Text>
      <FlatList
        data={allPlayers}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => togglePlayer(item)}
            style={{
              padding: 12,
              marginBottom: 8,
              borderWidth: 1,
              borderRadius: 8,
              backgroundColor: selectedPlayers.includes(item) ? 'lightgreen' : 'white',
            }}
          >
            <Text>{item}</Text>
          </TouchableOpacity>
        )}
      />
      <Text style={{ marginTop: 10 }}>Selected: {selectedPlayers.length}/6</Text>
    </View>
  );
}
