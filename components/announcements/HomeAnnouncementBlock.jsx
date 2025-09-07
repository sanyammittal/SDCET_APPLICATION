import { View, Text, StyleSheet } from 'react-native';
import ShortAnnouncementsDesc from '../announcements/ShortAnnouncementsDesc';

const HomeAnnouncementBlock = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Announcements</Text>
      <ShortAnnouncementsDesc title={'Short Description Announcement - 1'} />
      <ShortAnnouncementsDesc title={'Short Description Announcement - 2'} />
      <ShortAnnouncementsDesc title={'Short Description Announcement - 3'} />
      <Text style={styles.showAllBtn}>SHOW ALL</Text>
    </View>
  );
};

export default HomeAnnouncementBlock;

const styles = StyleSheet.create({
  container: {
    margin: 16,
    padding: 10,
  },
  title: {
    fontSize: 22,
  },
  showAllBtn: {
    marginTop: 20,
    fontSize: 17,
  },
});
