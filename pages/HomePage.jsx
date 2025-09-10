import { ScrollView, StyleSheet, Text, View } from 'react-native';
import HomePageHeader from '../components/header/HomePageHeader';
import HomeAnnouncementBlock from '../components/announcements/HomeAnnouncementBlock';
import AcademicDetails from '../components/academic-details/AcademicDetails';
import QuickAccess from '../components/quick-access/QuickAccess';
import { Fragment } from 'react';
// import DrawerMenu from '../components/navigation-bar/DrawerMenu';

const Welcome = () => {
  return (
    <View style={styles.title}>
      <Text style={styles.titleName}>Hello 👋, Sanyam</Text>
      <Text style={styles.titleDesc}>
        Ready to excel in your academic journey today?
      </Text>
    </View>
  );
};

const HomePage = () => {
  return (
    <Fragment>
      {/* <DrawerMenu /> */}
      <ScrollView style={styles.container}>
        {/* <HomePageHeader /> */}
        <Welcome />
        <AcademicDetails />
        <HomeAnnouncementBlock />
        <QuickAccess />
      </ScrollView>
    </Fragment>
  );
};

export default HomePage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    padding: 20,
  },
  titleName: {
    fontSize: 25,
    fontWeight: 700,
  },
  titleDesc: {
    fontSize: 15,
    marginTop: 5,
    color: '#454647',
  },
});
