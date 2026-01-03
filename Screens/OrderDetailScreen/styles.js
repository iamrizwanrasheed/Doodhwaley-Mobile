import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  header: {
    height: 56,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  cartIcon: {position: 'relative'},
  cartBadge: {
    width: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: '#2e7d72',
    borderRadius: 8,
  },
  cartBadgeText: {
    fontSize: 10,
    color: '#fff',
    fontWeight: '700',
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    marginTop: 10,
    alignItems: 'center',
    height: 50,
    borderWidth: 1,
    backgroundColor: 'rgba(255, 255, 255, 1)',
    borderColor: 'rgba(0, 0, 0, 0.1)',
    borderRadius: 10,
    paddingHorizontal: 16,
  },
  orderId: {
    fontSize: 16,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  cancelText: {
    color: '#d32f2f',
    fontWeight: '600',
    fontSize: 16,
  },
  trackerWrapper: {
    flexDirection: 'column',
    marginBottom: 24,
  },
  stepRow: {
    flexDirection: 'row',
    marginBottom: 0,
  },
  stepCol: {
    alignItems: 'center',
    marginRight: 12,
  },
  circle: {
    width: 14,
    height: 14,
    borderRadius: 7,
  },
  verticalLine: {
    width: 2,
    height: 40,
    backgroundColor: '#ccc',
    marginTop: 0,
  },
  stepTextCol: {
    justifyContent: 'start',
    marginTop: -3,
  },
  stepLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  stepTime: {
    fontSize: 13,
    color: '#888',
  },
  orderInfo: {
    padding: 12,
    backgroundColor: 'rgba(255, 255, 255, 1)',
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.1)',
  },
  infoRow: {
    marginBottom: 6,
    fontSize: 14,
    color: '#444',
  },
  bold: {
    fontWeight: '700',
    color: '#111',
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
    paddingHorizontal: 20,
  },
  outlinedText: {
    color: '#f57c00',
    fontWeight: '600',
  },
  filledBtn: {
    backgroundColor: '#f57c00',
    borderRadius: 6,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  filledText: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default styles;
