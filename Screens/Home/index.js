/* eslint-disable react/no-unstable-nested-components */
import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Image,
  ToastAndroid,
  FlatList,
  BackHandler,
} from 'react-native';
import {StatusBar} from 'react-native';
import {TextAlignLeft, UserCircle, ShoppingCart} from 'phosphor-react-native';
import Searchbar from '../../Components/Searchbar';
import CategoryCard from '../../Components/CategoryCard';
import Slider from '../../Components/Slider';
import useGetAllCategories from '../../hooks/useGetAllCategories';
import {Config} from '../../Constants';
import CartSummary from '../../Components/Cart/CartSummary';
import {useFocusEffect} from '@react-navigation/native';
import {getAllProductsByCategory} from '../../Services/Category';

const {width, height} = Dimensions.get('window');
let backPressCount = 0;
function Home({navigation}) {
  const backPressTimer = useRef(null);
  const {categories, loading, refresh} = useGetAllCategories();
  const [categoriesByType, setCategoriesByType] = useState({});
  const [sliderImages, setSliderImages] = useState([
    require('../../assets/images/1.jpg'),
    require('../../assets/images/2.jpeg'),
    require('../../assets/images/3.jpeg'),
  ]);

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        if (backPressCount === 0) {
          backPressCount += 1;
          ToastAndroid.show('Press back again to exit', ToastAndroid.SHORT);

          backPressTimer.current = setTimeout(() => {
            backPressCount = 0;
          }, 2000);

          return true; // prevent default back behavior
        } else {
          BackHandler?.exitApp(); // exit app
          return true;
        }
      };

      const subscription = BackHandler?.addEventListener(
        'hardwareBackPress',
        onBackPress,
      );

      return () => {
        if (subscription) {
          subscription?.remove();
        }
        clearTimeout(backPressTimer?.current);
      };
    }, []),
  );

  useEffect(() => {
    async function fetchDairyProducts() {
      try {
        if (categories?.length > 0) {
          // Group categories by type
          const groupedCategories = categories.reduce((acc, category) => {
            const type = category.type || 'Others';
            if (!acc[type]) {
              acc[type] = [];
            }
            acc[type].push(category);
            return acc;
          }, {});
          console.log('groupedCategories', groupedCategories);
          setCategoriesByType(groupedCategories);
        }
      } catch (error) {
        console.log(error);
      }
    }
    fetchDairyProducts();
  }, [categories]);

  const SkeletonLoader = () => (
    <View style={styles.skeletonLoader}>
      {/* Slider skeleton */}
      <View style={styles.skeletonLoaderContainer} />

      {/* Categories header skeleton */}
      <View style={styles.skeletonLoaderHeader} />

      {/* Categories grid skeleton */}
      <View style={styles.skeletonLoaderGrid}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((_, index) => (
          <View key={index} style={styles.skeletonLoaderGridItem} />
        ))}
      </View>
    </View>
  );

  const renderProductItem = ({item}) => (
    <TouchableOpacity
      onPress={() =>
        navigation.navigate('CategoryProducts', {
          id: item?._id,
          categoryName: item?.name,
        })
      }>
      <View style={styles.productItem}>
        <Image source={{uri: item?.image}} style={styles.productImage} />
        <View style={styles.productNameContainer}>
          <Text style={styles.productName}>{item?.name}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <>
      <SafeAreaView style={styles.container}>
        <StatusBar color={Config.baseColor} />
        <View style={styles.headerContainer}>
          <View style={styles.headerLeft}>
            <TextAlignLeft
              size={28}
              color={Config.baseColor}
              onPress={() => navigation.openDrawer()}
            />
            <TouchableOpacity
              style={styles.headerRightBtn}
              onPress={() => navigation.navigate('Cart')}>
              <ShoppingCart size={24} color={Config.baseColor} />
            </TouchableOpacity>
          </View>
          <View style={styles.searchbarContainer}>
            <Searchbar />
          </View>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{paddingBottom: 10}}>
          {loading ? (
            <SkeletonLoader />
          ) : (
            <>
              {/* <Slider
                images={sliderImages}
                showBullets={true}
                imageHeight={height * 0.25}
              /> */}
              {categoriesByType?.Dairy?.length > 0 && (
                <View style={styles.dairySection}>
                  <Image
                    source={require('../../assets/images/milkSplash2.png')}
                    style={styles.backgroundImage}
                  />
                  <View style={styles.dairyContent}>
                    <Text style={styles.dairyTitle}>Dairy</Text>
                    <Text style={styles.dairySubtitle}>
                      Large selection of milk & milk products
                    </Text>
                    <View style={styles.productList}>
                      <View style={styles?.gridContainer}>
                        {categoriesByType?.Dairy?.map(item => (
                          <View key={item._id} style={styles.gridItem}>
                            {renderProductItem({item})}
                          </View>
                        ))}
                      </View>
                    </View>
                  </View>
                </View>
              )}
              {categoriesByType?.Organic?.length > 0 && (
                <View style={styles.dairySection}>
                  {/* <Image
                    source={require('../../assets/images/milkSplash2.png')}
                    style={styles.backgroundImage}
                  /> */}
                  <View style={styles.dairyContent}>
                    <Text style={styles.dairyTitle}>Organic</Text>
                    <Text style={styles.dairySubtitle}>
                      Large selection of milk & milk products
                    </Text>
                    <View style={styles.productList}>
                      <View style={styles?.gridContainer}>
                        {categoriesByType?.Organic?.map(item => (
                          <View key={item._id} style={styles.gridItem}>
                            {renderProductItem({item})}
                          </View>
                        ))}
                      </View>
                    </View>
                  </View>
                </View>
              )}
              {categoriesByType?.['Breakfast essentials']?.length > 0 && (
                <View style={styles.dairySection}>
                  <Image
                    source={require('../../assets/images/milkSplash2.png')}
                    style={styles.backgroundImage}
                  />
                  <View style={styles.dairyContent}>
                    <Text style={styles.dairyTitle}>Breakfast Essentials</Text>
                    <Text style={styles.dairySubtitle}>
                      Large selection of milk & milk products
                    </Text>
                    <View style={styles.productList}>
                      <View style={styles?.gridContainer}>
                        {categoriesByType?.['Breakfast essentials']?.map(
                          item => (
                            <View key={item._id} style={styles.gridItem}>
                              {renderProductItem({item})}
                            </View>
                          ),
                        )}
                      </View>
                    </View>
                  </View>
                </View>
              )}
              {categoriesByType?.['Gourmet']?.length > 0 && (
                <View style={styles.dairySection}>
                  {/* <Image
                    source={require('../../assets/images/milkSplash2.png')}
                    style={styles.backgroundImage}
                  /> */}
                  <View style={styles.dairyContent}>
                    <Text style={styles.dairyTitle}>Gourmet</Text>
                    <Text style={styles.dairySubtitle}>
                      Large selection of milk & milk products
                    </Text>
                    <View style={styles.productList}>
                      <View style={styles?.gridContainer}>
                        {categoriesByType?.['Gourmet']?.map(item => (
                          <View key={item._id} style={styles.gridItem}>
                            {renderProductItem({item})}
                          </View>
                        ))}
                      </View>
                    </View>
                  </View>
                </View>
              )}
              {categoriesByType?.Others?.length > 0 && (
                <View>
                  <View style={styles.categoriesHeader}>
                    <Text style={styles.categoriesHeaderText}>Categories</Text>
                  </View>
                  <View style={styles.categoriesGrid}>
                    <View style={styles.categoriesGridItems}>
                      {categoriesByType?.Others?.map((category, index) => (
                        <CategoryCard
                          key={index}
                          image={category?.image}
                          id={category?._id}
                          ratio={width / 3 - 6}
                          name={category?.name}
                        />
                      ))}
                    </View>
                  </View>
                </View>
              )}
            </>
          )}
        </ScrollView>
      </SafeAreaView>
      <CartSummary appNavigation={navigation} />
    </>
  );
}

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingBottom: 10,
  },
  headerContainer: {
    flexDirection: 'column',
    paddingHorizontal: 14,
    paddingTop: 10,
    marginBottom: 10,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 3,
    rowGap: 1,
  },
  gridItem: {
    width: width / 3 - 6,
    height: width / 3 - 6,
    marginBottom: 3,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  headerRightBtn: {
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userIcon: {
    opacity: 0.8,
  },
  searchbarContainer: {
    marginBottom: 10,
  },
  dairySection: {
    width: width,
    height: height * 0.7,
    position: 'relative',
    overflow: 'hidden',
    alignSelf: 'center',
    marginBottom: 10,
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
    resizeMode: 'cover',
  },
  dairyContent: {
    paddingLeft: 10,
    paddingTop: 50,
  },
  dairyTitle: {
    color: 'black',
    fontSize: 20,
    fontWeight: 'bold',
  },
  dairySubtitle: {
    color: 'black',
    fontSize: 14,
    marginTop: 5,
  },
  productList: {
    marginTop: 20,
  },
  productItem: {
    width: width / 3 - 8,
    height: 120,
    marginBottom: 2,
    position: 'relative',
    padding: 0,
    alignItems: 'center',
    opacity: 1,
    justifyContent: 'flex-end',
  },
  productImage: {
    width: '100%',
    height: 120,
    position: 'absolute',
    top: 0,
    left: 0,
  },
  productNameContainer: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    justifyContent: 'flex-end',
    paddingBottom: 10,
  },
  productName: {
    color: 'black',
    fontSize: 16,
  },

  productPrice: {
    color: Config.baseColor,
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 2,
  },
  categoriesHeader: {
    backgroundColor: Config.baseColor,
    justifyContent: 'center',
    paddingLeft: 10,
    marginBottom: 10,
    height: height * 0.05,
  },
  categoriesHeaderText: {
    color: 'white',
    fontSize: 13,
    fontWeight: '600',
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 5,
    gap: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoriesGridItems: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: '100%',
    gap: 3,
  },
  skeletonLoader: {
    flex: 1,
  },
  skeletonLoaderContainer: {
    height: height * 0.25,
    backgroundColor: '#E1E9EE',
    marginBottom: 10,
  },
  skeletonLoaderHeader: {
    backgroundColor: '#E1E9EE',
    height: height * 0.05,
    marginVertical: 8,
  },
  skeletonLoaderGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 5,
    gap: 3,
  },
  skeletonLoaderGridItem: {
    width: width / 3 - 6,
    height: width / 3 - 6,
    backgroundColor: '#E1E9EE',
    marginBottom: 3,
  },
});
