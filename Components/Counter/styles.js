import {StyleSheet} from 'react-native';
import {Config} from '../../Constants';

export default StyleSheet.create({
  quantityBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#f28b82',
    borderRadius: 8,
    overflow: 'hidden',
    alignItems: 'center',
  },
  qtyButton: {
    flex: 1,
    height: 33,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Config.baseColor,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  qtySymbol: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  qtyDisplay: {
    paddingHorizontal: 14,
    backgroundColor: '#fff',
  },
  qtyText: {
    fontSize: 16,
    color: '#000',
  },
});
