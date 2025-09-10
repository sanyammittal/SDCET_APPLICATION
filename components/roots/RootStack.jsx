import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomePage from '../../pages/HomePage';
import NavigationBar from '../navigation-bar/NavigationBar';
import DrawerMenu from '../navigation-bar/DrawerMenu';

const Stack = createNativeStackNavigator();

const RootStack = () => {
  return (
    <Stack.Navigator initialRouteName="HomePage">
      <Stack.Screen
        name="HomePage"
        component={HomePage}
        options={{ headerShown: true }}
      />
      <Stack.Screen
        name="NavBar"
        component={NavigationBar}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="DrawerMenu"
        component={DrawerMenu}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

export default RootStack;
