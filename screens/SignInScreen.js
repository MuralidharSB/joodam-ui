
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';

export default function SignInScreen({ onSignInSuccess }) {
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');

  const handleSignIn = () => {
    if (userId === 'test' && password === '1234') {
      onSignInSuccess();
    } else {
      Alert.alert('Invalid credentials', 'Use test/1234 for demo');
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Sign In</Text>
      <TextInput
        placeholder="User ID"
        value={userId}
        onChangeText={setUserId}
        style={{ borderWidth: 1, padding: 10, width: '100%', marginBottom: 10 }}
      />
      <TextInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{ borderWidth: 1, padding: 10, width: '100%', marginBottom: 20 }}
      />
      <TouchableOpacity onPress={handleSignIn} style={{ backgroundColor: 'blue', padding: 15, borderRadius: 8 }}>
        <Text style={{ color: 'white' }}>Sign In</Text>
      </TouchableOpacity>
    </View>
  );
}
