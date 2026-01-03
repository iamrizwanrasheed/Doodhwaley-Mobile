import {StyleSheet, Dimensions} from 'react-native';
import {Config} from '../../Constants';

const {width, height} = Dimensions.get('window');
const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  phoneInputContainer: {
    width: width * 0.8,
    borderWidth: 1,
    borderColor: Config.baseColor,
    borderRadius: 10,
    overflow: 'hidden',
    height: height * 0.07,
  },
  phoneInput: {
    // borderRightWidth: 1,
    // borderRightColor: Config.baseColor,
    borderRightWidth: 0,
    height: height * 0.07,
  },
  phoneInputText: {
    fontSize: 16,
    fontFamily: Config.font,
  },
  exploreText: {
    color: '#A2A2A2',
    fontWeight: 300,
    fontSize: 20,
    marginTop: 30,
  },
});

export default styles;
