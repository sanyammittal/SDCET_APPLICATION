import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomePage from '../../pages/HomePage';
import NavigationBar from '../navigation-bar/NavigationBar';

const Stack = createNativeStackNavigator();

const RootStack = () => {
  return (
    <Stack.Navigator initialRouteName="NavBar">
      <Stack.Screen
        name="HomePage"
        component={HomePage}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="NavBar"
        component={NavigationBar}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

export default RootStack;
