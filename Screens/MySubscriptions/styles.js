import {StyleSheet} from 'react-native';
import {Config} from '../../Constants';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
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
  dropdown: {
    width: 120,
    height: 30,
    borderWidth: 1,
    borderColor: 'lightgray',
    borderRadius: 50,
    paddingHorizontal: 10,
  },
  dropdownContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  listContainer: {
    padding: 16,
    gap: 10,
  },
  card: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#f9f9f9',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  image: {
    width: 60,
    height: '100%',
    borderRadius: 8,
    resizeMode: 'cover',
  },
  content: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 6,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  dateText: {
    color: '#777',
    fontSize: 14,
  },
  priceBadge: {
    backgroundColor: '#e6f4f1',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  priceText: {
    color: '#2e7d72',
    fontWeight: '600',
    fontSize: 14,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 16,
  },
  errorText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabsContainer: {
    marginTop: 20,
  },
  tabsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  tabButton: {
    alignItems: 'center',
  },
  tabText: {
    fontSize: 16,
    color: '#999',
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  activeText: {
    color: Config.baseColor,
    fontWeight: '700',
  },
  indicator: {
    marginTop: 4,
    height: 3,
    width: 30,
    borderRadius: 2,
    backgroundColor: 'transparent',
  },
  bottomLine: {
    marginTop: 8,
    borderBottomWidth: 1,
    borderColor: '#ccc',
    borderStyle: 'dashed',
  },
});
