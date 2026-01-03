import {StyleSheet} from 'react-native';
import {Config} from '../../Constants';

export default StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    elevation: 2,
    margin: 12,
    alignItems: 'flex-start',
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 10,
  },
  detailsContainer: {
    flex: 1,
    marginLeft: 12,
  },
  brand: {
    fontWeight: 'bold',
    fontSize: 14,
    color: '#000',
  },
  productName: {
    fontWeight: 'normal',
  },
  weight: {
    fontSize: 13,
    color: '#555',
    marginVertical: 2,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  strikedPrice: {
    textDecorationLine: 'line-through',
    color: '#888',
    fontSize: 13,
  },
  discountedPrice: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#000',
  },
  saved: {
    backgroundColor: '#e6f4ea',
    color: '#2e7d32',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    fontSize: 12,
    marginTop: 4,
    alignSelf: 'flex-start',
  },
  bottomRow: {
    flexDirection: 'row',
    marginTop: 12,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  offerBox: {
    backgroundColor: '#f1f9ea',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    borderColor: '#cddc39',
    borderWidth: 1,
  },
  offerText: {
    color: '#388e3c',
    fontWeight: '600',
    fontSize: 13,
  },
  quantityBox: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#f28b82',
    borderRadius: 8,
    overflow: 'hidden',
    alignItems: 'center',
  },
  qtyButton: {
    backgroundColor: '#f28b82',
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
  buttonContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 5,
  },
  subscribeButton: {
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: Config.baseColor,
    padding: 8,
    borderRadius: 5,
    flex: 1,
    alignItems: 'center',
  },
  subscribeButtonText: {
    color: Config.baseColor,
    fontSize: 12,
    fontWeight: 'bold',
    fontFamily: Config.font,
  },
  buyOnceButton: {
    backgroundColor: Config.baseColor,
    padding: 8,
    borderRadius: 5,
    flex: 1,
    alignItems: 'center',
  },
  buyOnceButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
    fontFamily: Config.font,
  },
});
