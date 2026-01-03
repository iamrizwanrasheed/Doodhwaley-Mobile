import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  header: {
    height: 56,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    elevation: 2,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  cartIcon: {position: 'relative'},
  cartBadge: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: '#2e7d72',
    borderRadius: 8,
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  cartBadgeText: {
    fontSize: 10,
    color: '#fff',
    fontWeight: '700',
  },
  tableHeader: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  tableText: {
    fontWeight: '700',
    fontSize: 14,
    color: '#000',
  },
  itemRow: {
    flexDirection: 'row',
    paddingVertical: 8,
    borderBottomWidth: 0.5,
    borderColor: '#ccc',
  },
  itemName: {
    fontSize: 14,
    fontWeight: '500',
  },
  itemQty: {
    fontSize: 13,
    color: '#777',
  },
  itemPrice: {
    fontSize: 14,
    textAlign: 'right',
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: '#ccc',
    marginVertical: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  summaryLabel: {
    fontSize: 15,
    color: '#333',
  },
  summaryValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#000',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderColor: '#eee',
    backgroundColor: '#fff',
  },
  outlinedBtn: {
    borderWidth: 1,
    borderColor: '#f57c00',
    borderRadius: 6,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  outlinedText: {
    color: '#f57c00',
    fontWeight: '600',
  },
  filledBtn: {
    backgroundColor: '#f57c00',
    borderRadius: 6,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  filledText: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default styles;
