import { Image, StyleSheet } from 'react-native';

const BackGround = () => {
  return (
    <Image
      source={require('../../assets/images/SDCET_APP_BG.jpg')}
      style={styles.img}
    />
  );
};

export default BackGround;

const styles = StyleSheet.create({
  img: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    opacity: 0.15,
    marginTop: 60,
  },
});
