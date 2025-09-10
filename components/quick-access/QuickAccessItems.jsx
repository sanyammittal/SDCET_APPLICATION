import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const QuickAccessItems = ({ item }) => {
  return (
    <TouchableOpacity style={styles.container}>
      <View style={styles.icon}>
        <Image />
      </View>
      <Text style={styles.iconDesc}>{item}</Text>
    </TouchableOpacity>
  );
};

export default QuickAccessItems;

const styles = StyleSheet.create({
  container: {
    height: 80,
    margin: 5,
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 7,
    borderRadius: 10,
  },
  icon: {
    backgroundColor: 'red',
    width: 60,
    height: 60,
    marginLeft: '10%',
  },
  iconDesc: {
    marginLeft: '10%',
    fontSize: 20,
  },
});
