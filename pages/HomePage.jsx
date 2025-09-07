import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Fragment } from 'react';
import HomePageHeader from '../components/header/HomePageHeader';
import CoursesCategory from '../components/courses/CoursesCategory';
import HomeAnnouncementBlock from '../components/announcements/HomeAnnouncementBlock';
import BackGround from '../components/background/BackGround';

const HomePage = () => {
  return (
    <Fragment>
      <BackGround />
      <ScrollView style={styles.container}>
        <HomePageHeader />
        <HomeAnnouncementBlock />
        {/* <CoursesCategory /> */}
      </ScrollView>
    </Fragment>
  );
};

export default HomePage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
