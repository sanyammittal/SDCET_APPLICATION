import { StyleSheet, Text, View } from 'react-native';

const ShortAnnouncementsDesc = ({ data }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{data}</Text>
        <Text style={styles.category}>academic</Text>
      </View>
      <View style={styles.body}>
        <Text style={styles.desc}>
          Join us for an exciting 24 hours hackathon! Build innovative projects,
          network with peer, and win amazing prices ...
        </Text>
        <View style={styles.dateAndName}>
          <Text style={styles.date}>🗓️ 09/09/2025</Text>
          <Text style={styles.date}>🧑🏻‍🏫 Mrs. Shikha Sharma</Text>
        </View>
      </View>
      <View style={styles.footer}>
        <Text style={styles.details}>View Details</Text>
      </View>
    </View>
  );
};

export default ShortAnnouncementsDesc;

const styles = StyleSheet.create({
  container: {
    height: 210,
    width: 360,
    backgroundColor: 'white',
    marginRight: 12,
    marginTop: 20,
    marginBottom:10,
    elevation: 7,
    padding: 10,
    borderRadius: 13,
    borderColor: 'red',
    borderLeftWidth: 6,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: 500,
    marginTop: 8,
  },
  category: {
    backgroundColor: '#b8fba4ff',
    marginTop: 7,
    padding: 3,
    paddingLeft: 6,
    paddingRight: 6,
    borderRadius: 10,
    color: '#265203ff',
    fontWeight: 600,
  },
  desc: {
    marginTop: 10,
    fontSize: 17,
    fontWeight: '500',
    color: '#525452ff',
  },
  dateAndName: {
    flexDirection: 'row',
    marginTop: 10,
    paddingBottom: 10,
  },
  date: {
    fontSize: 14,
    marginLeft: 15,
    fontWeight: 600,
    color: '#303030ff',
  },
  details: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'right',
    marginRight: 20,
    marginTop: 10,
  },
});
