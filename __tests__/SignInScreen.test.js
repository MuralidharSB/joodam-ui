
import React from 'react';
import renderer from 'react-test-renderer';
import SignInScreen from '../screens/SignInScreen';

it('renders SignInScreen correctly', () => {
  const tree = renderer.create(<SignInScreen onSignInSuccess={() => {}} />).toJSON();
  expect(tree).toMatchSnapshot();
});
