import { Image, StyleSheet, Text, View } from 'react-native';

const HomePageHeader = () => {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.studentHello}>Hello </Text>
        <Text style={styles.studentName}>Sanyam 👋</Text>
      </View>
      <View>
        <Image
          source={require('../../assets/images/SDCET_LOGO.png')}
          style={styles.sdcetLogo}
        />
      </View>
    </View>
  );
};

export default HomePageHeader;

const styles = StyleSheet.create({
  header: {
    backgroundColor: 'white',
    height: 140,
    paddingTop: 48,
    paddingRight: 30,
    paddingLeft: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    elevation:4
  },
  studentHello: {
    marginTop: 8,
    fontSize: 17,
  },
  studentName: {
    fontSize: 27,
  },
  sdcetLogo: {
    width: 60,
    height: 80,
  },
});
