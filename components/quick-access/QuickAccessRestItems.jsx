import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const QuickAccessRestItems = ({ item }) => {
  return (
    <TouchableOpacity style={styles.container}>
      <View style={styles.icon}>
        <Image />
      </View>
      <Text style={styles.iconDesc}>{item}</Text>
    </TouchableOpacity>
  );
};

export default QuickAccessRestItems;

const styles = StyleSheet.create({
  container: {
    width: 80,
    height: 120,
    margin: 6,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    elevation: 7,
    borderRadius: 10,
  },
  icon: {
    backgroundColor: 'red',
    width: 60,
    height: 60,
  },
  iconDesc: {
    fontSize: 12,
    marginTop: 7,
  },
});
