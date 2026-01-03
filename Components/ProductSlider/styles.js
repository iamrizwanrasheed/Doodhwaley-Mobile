import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 5,
    elevation: 3,
    margin: 5,
  },
  brand: {
    color: '#0099ff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  productName: {
    fontSize: 18,
    fontWeight: '500',
    marginVertical: 4,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginRight: 8,
  },
  originalPrice: {
    fontSize: 16,
    color: '#888',
    textDecorationLine: 'line-through',
    marginRight: 8,
  },
  discount: {
    fontSize: 16,
    color: '#e53935',
    fontWeight: 'bold',
  },
  taxNote: {
    fontSize: 12,
    color: '#666',
    marginBottom: 10,
  },
  mainImage: {
    width: '100%',
    height: 300,
    resizeMode: 'cover',
    borderRadius: 8,
    marginBottom: 10,
  },
  thumbnailContainer: {
    flexDirection: 'row',
    marginTop: 10,
  },
  thumbnail: {
    width: 60,
    height: 60,
    borderRadius: 6,
    marginRight: 10,
    borderWidth: 2,
    borderColor: '#ccc',
  },
});

export default styles;
