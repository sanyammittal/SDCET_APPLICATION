import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomePage from '../../pages/HomePage';
import DepartmentsPage from '../../pages/DepartmentsPage';
import MessagesPage from '../../pages/MessagesPage';
import ProfilePage from '../../pages/ProfilePage';

const Tab = createBottomTabNavigator();

const NavigationBar = () => {
  return (
    <Tab.Navigator initialRouteName="HomePage">
      <Tab.Screen
        name="HomePage"
        component={HomePage}
        options={{ headerShown: false }}
      />
      <Tab.Screen name="DepartmentsPage" component={DepartmentsPage} />
      <Tab.Screen name="MessagesPage" component={MessagesPage} />
      <Tab.Screen name="ProfilePage" component={ProfilePage} />
    </Tab.Navigator>
  );
};

export default NavigationBar;
