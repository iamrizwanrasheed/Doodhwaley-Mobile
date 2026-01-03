import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  Image,
  TouchableWithoutFeedback,
} from 'react-native';
import {styles} from './styles';
import {Calendar, CaretLeft} from 'phosphor-react-native';
import {getUserOrders} from '../../Services/Order';
import {getSubscriptions} from '../../Services/Subscription';
import AsyncStorage from '@react-native-async-storage/async-storage';
import withAuth from '../../HOC/withAuth';
import {Config} from '../../Constants';
import {Dropdown} from 'react-native-element-dropdown';
import CustomSelect from '../../Components/CustomSelect';

function MySubscriptions({navigation}) {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('active');
  const [isFocus, setIsFocus] = useState(false);
  const [value, setValue] = useState(null);
  const data = [
    {label: 'Active', value: 'active'},
    {label: 'Completed', value: 'completed'},
    {label: 'Cancelled', value: 'cancelled'},
  ];
  useEffect(() => {
    fetchSubscriptions();
  }, []);

  const fetchSubscriptions = async () => {
    try {
      const userId = await AsyncStorage.getItem('userId');
      const allSubscriptions = await getSubscriptions(userId);
      setSubscriptions(allSubscriptions);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  console.log('RIZWAN :: subscriptions', subscriptions);

  const renderHeader = () => {
    return (
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.navigate('Home')}
          style={styles.backButton}>
          <CaretLeft size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Subscriptions</Text>
      </View>
    );
  };

  const renderTabs = () => {
    const tabs = ['active', 'completed', 'cancelled'];
    return (
      <View style={styles.tabsContainer}>
        <View style={styles.tabsRow}>
          {tabs.map(tab => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={styles.tabButton}>
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab && styles.activeText,
                ]}>
                {tab}
              </Text>
              <View
                style={[
                  styles.indicator,
                  {
                    backgroundColor:
                      activeTab === tab ? Config.baseColor : 'transparent',
                  },
                ]}
              />
              }
            </TouchableOpacity>
          ))}
        </View>
        <View style={styles.bottomLine} />
      </View>
    );
  };

  const renderSubscriptionItem = ({item}) => {
    console.log('RIZWAN :: item', item);
    return (
      <TouchableWithoutFeedback
        onPress={() =>
          navigation.navigate('SubscriptionDetails', {subscription: item})
        }>
        <View style={[styles.card, {position: 'relative'}]}>
          <Image
            source={{uri: item?.productId?.image}} // Replace with actual image URL or local asset
            style={styles.image}
          />

          <View style={styles.content}>
            <Text style={styles.title}>{item?.productId?.name}</Text>

            <View style={styles.dateRow}>
              <Calendar size={16} color="#999" />
              <Text style={styles.dateText}>
                {item?.startDate.split('T')[0]} - {item?.endDate.split('T')[0]}
              </Text>
            </View>
            <View style={styles.dropdownContainer}>
              <View style={styles.priceBadge}>
                <Text style={styles.priceText}>
                  PKR {item?.productId?.price}
                </Text>
              </View>
              <Dropdown
                style={[styles.dropdown, isFocus && {borderColor: 'blue'}]}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                data={data}
                maxHeight={300}
                labelField="label"
                valueField="value"
                containerStyle={{borderRadius: 5}}
                placeholder={!isFocus ? 'Select item' : '...'}
                searchPlaceholder="Search..."
                value={item?.status}
                onFocus={() => {}}
                onBlur={() => {}}
                onChange={item => {
                  setValue(item.value);
                  setIsFocus(false);
                }}
                // renderLeftIcon={() => (
                //   <AntDesign
                //     style={styles.icon}
                //     color={isFocus ? 'blue' : 'black'}
                //     name="Safety"
                //     size={20}
                //   />
                // )}
              />
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    );
  };

  const filteredSubscriptions = subscriptions.filter(
    subscription => subscription.status === activeTab,
  );

  if (loading) {
    return (
      <View style={styles.container}>
        {renderHeader()}
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        {renderHeader()}
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }
  console.log(
    'RIZWAN :: filteredSubscriptions',
    filteredSubscriptions.reverse(),
  );
  return (
    <View style={styles.container}>
      {renderHeader()}
      {renderTabs()}
      <FlatList
        data={filteredSubscriptions}
        renderItem={renderSubscriptionItem}
        keyExtractor={item => item._id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No {activeTab} subscriptions found
          </Text>
        }
      />
    </View>
  );
}

export default withAuth(MySubscriptions);
