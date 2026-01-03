import {StyleSheet, Dimensions} from 'react-native';
import {Config} from '../../Constants';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    width: Dimensions.get('window').width - 0,
  },
  stepContainer: {
    alignItems: 'center',
    position: 'relative',
  },
  circle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#ccc',
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  completedCircle: {
    backgroundColor: Config.baseColor,
    borderColor: Config.baseColor,
  },
  currentCircle: {
    borderColor: Config.baseColor,
  },
  innerDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Config.baseColor,
  },
  label: {
    width: 120,
    marginTop: 4,
    fontSize: 12,
    textAlign: 'center',
    position: 'absolute',
    top: 25,
  },
  activeLabel: {
    color: Config.baseColor,
    fontWeight: 'bold',
  },
  inactiveLabel: {
    color: '#999',
  },
  line: {
    width: 100,
    height: 2,
  },
  completedLine: {
    backgroundColor: Config.baseColor,
  },
  pendingLine: {
    backgroundColor: '#ccc',
  },
});

export default styles;
