import { StyleSheet, Text, View } from 'react-native';

const AcademicDetails = () => {
  return (
    <View style={styles.academicDetails}>
      <View style={styles.detailsBox}>
        <Text style={[styles.detailsValue, { color: '#7b0707ff' }]}>94%</Text>
        <Text style={styles.detailsDesc}>Attendance</Text>
      </View>
      <View style={styles.detailsBox}>
        <Text style={[styles.detailsValue, { color: '#032b68ff' }]}>7.5</Text>
        <Text style={styles.detailsDesc}>CGPA</Text>
      </View>
      <View style={styles.detailsBox}>
        <Text style={[styles.detailsValue, { color: '#036826ff' }]}>7th</Text>
        <Text style={styles.detailsDesc}>Semester</Text>
      </View>
    </View>
  );
};

export default AcademicDetails;

const styles = StyleSheet.create({
  academicDetails: {
    margin: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailsBox: {
    width: 110,
    height: 70,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    elevation: 7,
    borderRadius: 10,
  },
  detailsValue: {
    fontSize: 27,
    fontWeight: 700,
  },
  detailsDesc: {
    fontSize: 14,
    color: '#454647',
  },
});
