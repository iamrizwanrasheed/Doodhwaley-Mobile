import {StyleSheet} from 'react-native';
import {Config} from '../../Constants';
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    // padding: 10,
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
    borderWidth: 1,
    borderColor: '#D5D5D5',
    borderRadius: 10,
    shadowColor: '#D5D5D5',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tab: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },
  firstTab: {
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
  },
  lastTab: {
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
  },
  activeTab: {
    backgroundColor: Config.baseColor,
  },
  tabText: {
    color: '#333',
    fontSize: 16,
    fontFamily: Config.font,
  },
  activeTabText: {
    color: 'white',
  },
  orderCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  orderCardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  orderCardLeft: {
    flex: 1,
  },
  orderCardRight: {
    flex: 1,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  orderId: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: Config.font,
  },
  orderStatus: {
    fontSize: 14,
    fontWeight: '500',
    fontFamily: Config.font,
  },
  orderInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  date: {
    color: '#666',
    fontSize: 14,
    fontFamily: Config.font,
  },
  items: {
    color: '#666',
    fontSize: 14,
    fontFamily: Config.font,
  },
  total: {
    fontSize: 16,
    fontWeight: '600',
    color: Config.baseColor,
    fontFamily: Config.font,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  error: {
    color: '#e74c3c',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 16,
    fontFamily: Config.font,
  },
  retryButton: {
    backgroundColor: Config.baseColor,
    padding: 12,
    borderRadius: 8,
  },
  retryText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: Config.font,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    fontFamily: Config.font,
  },
  dateContainer: {
    padding: 10,
  },

  card: {
    backgroundColor: '#fff',
    padding: 15,
    width: '95%',
    alignSelf: 'center',
    borderRadius: 10,
    marginBottom: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: {width: 2, height: 2},
    shadowRadius: 4,
  },
  row: {
    marginBottom: 8,
  },
  label: {
    fontWeight: '400',
    fontSize: 14,
    color: '#000',
  },
  value: {
    fontWeight: '400',
    fontSize: 14,
    color: '#222',
  },
  valueBold: {
    fontWeight: '600',
    fontSize: 14,
    color: '#000',
    textTransform: 'uppercase',
  },
  statusDeclined: {
    color: 'red',
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  failureNote: {
    color: '#888',
    fontSize: 13,
  },
  icon: {
    position: 'absolute',
    right: 15,
    top: '50%',
  },
});
export default styles;
