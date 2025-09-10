import { createDrawerNavigator } from '@react-navigation/drawer';
import HomePage from '../../pages/HomePage';

const Drawer = createDrawerNavigator();
const DrawerMenu = () => {
  return (
    <Drawer.Navigator initialRouteName="HomePage">
      <Drawer.Screen name="HomePage" component={HomePage} />
    </Drawer.Navigator>
  );
};

export default DrawerMenu;
