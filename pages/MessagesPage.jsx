import { StyleSheet, Text, View } from 'react-native';

const MessagesPage = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.textDemo}>MESSAGES</Text>
    </View>
  );
};

export default MessagesPage;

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
