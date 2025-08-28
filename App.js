
import React, { useState } from 'react';
import SignInScreen from './screens/SignInScreen';
import FixtureScreen from './screens/FixtureScreen';
import PlayerSelectionScreen from './screens/PlayerSelectionScreen';

export default function App() {
  const [screen, setScreen] = useState('signin');
  const [selectedFixture, setSelectedFixture] = useState(null);

  if (screen === 'signin') {
    return <SignInScreen onSignInSuccess={() => setScreen('fixtures')} />;
  }

  if (screen === 'fixtures') {
    return <FixtureScreen onFixtureSelect={(fixture) => { setSelectedFixture(fixture); setScreen('players'); }} />;
  }

  if (screen === 'players') {
    return <PlayerSelectionScreen fixture={selectedFixture} />;
  }

  return null;
}
