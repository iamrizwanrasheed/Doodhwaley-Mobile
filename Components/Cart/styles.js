import {StyleSheet, Dimensions} from 'react-native';
import {Config} from '../../Constants';

const {width} = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    width: width,
    flexDirection: 'row',
    height: 60,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 5,
    zIndex: 9999,
  },
  detailsContainer: {
    width: '50%',
    backgroundColor: Config.baseColor,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  itemCount: {
    color: '#fff',
    fontSize: 14,
    fontFamily: Config.font,
  },
  totalPrice: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: Config.font,
  },
  viewCartButton: {
    width: '50%',
    backgroundColor: '#2c3e50',
    justifyContent: 'center',
    alignItems: 'center',
  },
  viewCartText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: Config.font,
  },
});

export default styles;
