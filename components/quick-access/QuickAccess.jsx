import { StyleSheet, Text, View } from 'react-native';
import QuickAccessItems from './QuickAccessItems';
import QuickAccessRestItems from './QuickAccessRestItems';

const QuickAccess = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quick Access</Text>
      <View style={styles.content}>
        <View style={styles.separateBlock}>
          <QuickAccessItems item={'Departments'} />
          <QuickAccessItems item={'College Events'} />
        </View>
        <QuickAccessRestItems item={'Sports'} />
        <QuickAccessRestItems item={'Attendance'} />
        <QuickAccessRestItems item={'Placements'} />
        <QuickAccessRestItems item={'Library'} />
      </View>
    </View>
  );
};

export default QuickAccess;

const styles = StyleSheet.create({
  container: {
    margin: 20,
    marginTop: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: 500,
  },
  content: {
    marginTop: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  separateBlock: {
    width: '100%',
    marginBottom: 5,
  },
});
