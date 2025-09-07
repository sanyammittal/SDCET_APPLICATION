import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const CoursesList = ({ title }) => {
  return (
    <TouchableOpacity style={styles.courseButton}>
      <Text style={styles.courseButtonText}>{title}</Text>
    </TouchableOpacity>
  );
};

const CoursesCategory = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Courses</Text>
      <View style={styles.cat}>
        <CoursesList title={'Courses - 1'} />
        <CoursesList title={'Courses - 2'} />
        <CoursesList title={'Courses - 3'} />
        <CoursesList title={'MORE'} />
      </View>
    </View>
  );
};

export default CoursesCategory;

const styles = StyleSheet.create({
  container: {
    margin: 16,
    backgroundColor: 'red',
    padding: 10,
  },
  title: {
    fontSize: 20,
  },
  cat: {
    width: '100%',
    marginTop: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: 'blue',
  },
  courseButton: {
    width: 150,
    height: 40,
    backgroundColor: 'green',
    margin: 10,
    elevation: 7,
  },
  courseButtonText: {
    textAlign: 'center',
    fontSize: 13,
    fontWeight: 'bold',
    lineHeight: 42,
    color: 'white',
  },
});
