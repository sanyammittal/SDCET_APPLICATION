import { StyleSheet, Text, View } from 'react-native';

const ProfilePage = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.textDemo}>PROFILE</Text>
    </View>
  );
};

export default ProfilePage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  textDemo: {
    marginTop: 30,
    textAlign: 'center',
    lineHeight: 700,
    fontSize: 40,
  },
});
