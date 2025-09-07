import { StyleSheet, Text, View } from 'react-native';

const ShortAnnouncementsDesc = ({ title }) => {
  return (
    <View style={styles.container}>
      <View>
            <Text></Text>
      </View>
    </View>
  );
};

export default ShortAnnouncementsDesc;

const styles = StyleSheet.create({
  container: {
    height: 300,
    backgroundColor: 'white',
    marginTop: 20,
    elevation: 7,
  },
  textDemo: {
    marginTop: 30,
    textAlign: 'center',
    lineHeight: 250,
    fontSize: 20,
  },
});
