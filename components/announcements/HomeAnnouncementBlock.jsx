import {
  Image,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import ShortAnnouncementsDesc from '../announcements/ShortAnnouncementsDesc';

const latestAnnouncementData = [
  { id: '1', title: 'Smart India Hackathon' },
  { id: '2', title: 'Badminton Match' },
  { id: '3', title: 'Coding Competition' },
  { id: '4', title: 'Chess Competition' },
];

const HomeAnnouncementBlock = () => {
  const renderAnnouncement = ({ announcement }) => (
    <ShortAnnouncementsDesc data={'Smart India Hackathon'} />
  );

  return (
    <View style={styles.container}>
      <View style={styles.titleView}>
        <Image
          source={require('../../assets/icons/ANNOUNCEMENT_ICON.png')}
          style={styles.icon}
        />
        <Text style={styles.title}>Announcements</Text>
        <TouchableOpacity>
          <Text style={styles.showAllBtn}>VIEW ALL</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        horizontal
        data={latestAnnouncementData}
        renderItem={renderAnnouncement}
        keyExtractor={announcement => announcement.id}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};

export default HomeAnnouncementBlock;

const styles = StyleSheet.create({
  container: {
    margin: 10,
    marginTop: 5,
    padding: 10,
  },
  titleView: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    width: 40,
    height: 40,
  },
  title: {
    fontSize: 21,
    fontWeight: 500,
    marginLeft: 12,
  },
  showAllBtn: {
    fontSize: 13,
    fontWeight: 500,
    color: '#454647',
    textAlign: 'right',
    marginLeft: '20%',
    textDecorationLine: 'underline',
  },
});
