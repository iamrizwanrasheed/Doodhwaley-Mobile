import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#fff'},
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailsContainer: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 5,
    paddingVertical: 10,
    backgroundColor: '#fff',
    gap: 10,
    // shadowColor: '#000',
    // shadowOffset: {width: 0, height: 2},
    // shadowOpacity: 0.25,
    // shadowRadius: 3.84,
    // elevation: 5,
    // zIndex: 1, // Add zIndex to ensure shadow shows
    // borderBottomWidth: 1,
    // borderBottomColor: 'rgba(0,0,0,0.1)', // Fallback border for platforms where shadow doesn't work
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {fontSize: 16, fontWeight: '600'},
  orderText: {fontSize: 16, fontWeight: '600'},
  orderId: {color: '#2e7d72'},
  deleteBtn: {
    backgroundColor: '#f1f1f1',
    borderRadius: 20,
    padding: 10,
  },
  infoCard: {
    marginTop: 16,
    backgroundColor: '#f8f8f8',
    padding: 14,
    borderRadius: 12,
  },
  infoRow: {
    flexDirection: 'row',
    gap: 4,
    alignItems: 'center',
    marginBottom: 8,
  },
  infoText: {fontSize: 14, color: '#555'},
  label: {fontSize: 14, fontWeight: '600', marginTop: 0, marginBottom: 0},
  sectionTitle: {fontSize: 16, fontWeight: '600', marginVertical: 12},
  productCard: {
    flexDirection: 'row',
    backgroundColor: '#f8f8f8',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  productImage: {width: 80, height: 80, resizeMode: 'cover', borderRadius: 8},
  productInfo: {marginLeft: 12, flex: 1},
  productTitle: {fontSize: 15, fontWeight: '600'},
  subText: {fontSize: 13, color: '#777', marginVertical: 4},
  priceRow: {flexDirection: 'row', alignItems: 'center'},
  newPrice: {fontSize: 15, color: '#2e7d72', fontWeight: '700', marginRight: 8},
  oldPrice: {
    fontSize: 14,
    color: '#999',
    textDecorationLine: 'line-through',
  },
  dashedLine: {
    borderBottomWidth: 1,
    borderColor: '#ccc',
    borderStyle: 'dashed',
    marginVertical: 16,
  },
  summary: {gap: 10},
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  boldText: {fontWeight: '700'},
  totalPrice: {fontWeight: '700', fontSize: 16, color: '#2e7d72'},

  historyContainer: {padding: 16},
  historyHeader: {fontSize: 18, fontWeight: '700', marginBottom: 12},
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  historyLabel: {color: '#999', fontSize: 14},
  dateText: {color: '#2e7d72', fontSize: 15, fontWeight: '600'},
  statusBadge: {
    flexDirection: 'row',
    backgroundColor: '#fff4e0',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    alignItems: 'center',
  },
  statusText: {
    color: '#e09000',
    fontSize: 14,
    fontWeight: '600',
  },
  divider: {
    borderBottomWidth: 1,
    borderColor: '#ccc',
    borderStyle: 'dashed',
    marginVertical: 10,
  },
  showMore: {
    color: '#2e7d72',
    textAlign: 'center',
    marginTop: 10,
    fontWeight: '600',
  },
});

export default styles;
