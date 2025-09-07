import { StyleSheet, Text, View } from 'react-native';

const DepartmentsPage = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.textDemo}>DEPARTMENTS</Text>
    </View>
  );
};

export default DepartmentsPage;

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
