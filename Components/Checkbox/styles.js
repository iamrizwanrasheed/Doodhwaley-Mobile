import {StyleSheet} from 'react-native';
import {Config} from '../../Constants';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  checkbox: {
    height: 20,
    width: 20,
    borderWidth: 2,
    borderRadius: 4,
    borderColor: Config.baseColor,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checked: {
    backgroundColor: Config.baseColor,
  },
  innerCheck: {
    width: 10,
    height: 10,
    backgroundColor: '#fff',
  },
  label: {
    marginLeft: 8,
    fontSize: 16,
    color: '#333',
  },
});

export default styles;
