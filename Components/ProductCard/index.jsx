import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import {Plus, Minus, Spinner} from 'phosphor-react-native';
import {useCart} from '../../hooks/useCart';
import styles from './styles';
import {
  addToCart as addToCartService,
  updateCartItem,
  clearCart as clearCartService,
} from '../../Services/Cart';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Counter from '../Counter/Counter';

export default function ProductCard({product, navigation}) {
  const [loading, setLoading] = useState(false);
  const {addToCart, isInCart, getQuantity, updateQuantity, clearCart} =
    useCart();
  const inCart = isInCart(product._id);
  const quantity = getQuantity(product._id);

  const handleBuyOnce = () => {
    try {
      setLoading(true);
      addToCartService({
        productId: product._id,
        quantity: 1,
        size: product.size,
      }).then(response => {
        if (response.success) {
          setLoading(false);
          addToCart(product);
        }
      });
    } catch (error) {
      console.log('cartError : ', error);
    }
  };

  const handleIncrement = async () => {
    const userId = await AsyncStorage.getItem('userId');
    try {
      updateCartItem(product._id, quantity + 1, userId).then(response => {
        if (response.success) {
          updateQuantity(product._id, quantity + 1);
        }
      });
    } catch (error) {
      console.log('cartError : ', error);
    }
  };

  const handleDecrement = async () => {
    const userId = await AsyncStorage.getItem('userId');
    console.log('userId : ', userId);
    try {
      updateCartItem(product._id, quantity - 1, userId).then(response => {
        console.log('cartResponse : ', response);
        if (response.success) {
          updateQuantity(product._id, quantity - 1);
        }
      });
    } catch (error) {
      console.log('cartError : ', error);
    }
  };

  const handleSubscribe = () => {
    navigation.navigate('SubscriptionCart', {product});
  };

  // useEffect(() => {
  //   try {
  //     clearCartService().then(response => {
  //       console.log('cartResponse : ', response);
  //       if (response.success) {
  //         clearCart();
  //       }
  //     });
  //   } catch (error) {
  //     console.log('cartError : ', error);
  //   }
  // }, []);

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => navigation.navigate('ProductDetail', {product})}>
      <View style={styles.card}>
        <Image
          source={{uri: product?.image}} // Replace with actual image URI or use require()
          style={styles.image}
        />
        <View style={styles.detailsContainer}>
          <Text style={styles.brand}>
            {product?.brand}{' '}
            <Text style={styles.productName}>{product?.name}</Text>
          </Text>
          <Text style={styles.weight}>{product?.size}</Text>
          <View style={styles.priceRow}>
            <Text style={styles.strikedPrice}>{product?.price}</Text>
            <Text style={styles.discountedPrice}>{product?.price}</Text>
          </View>
          <Text style={styles.saved}>Saved {product?.discount}%</Text>
          <View style={styles.bottomRow}>
            {/* <TouchableOpacity style={styles.offerBox}>
              <Text style={styles.offerText}>Har Din Sasta!</Text>
            </TouchableOpacity> */}

            {/* {inCart && (
              <Counter
                handleDecrement={handleDecrement}
                handleIncrement={handleIncrement}
                quantity={quantity}
              />
            )} */}
          </View>
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.subscribeButton}
              onPress={handleSubscribe}>
              <Text style={styles.subscribeButtonText}>Subscribe Now</Text>
            </TouchableOpacity>
            {inCart ? (
              <Counter
                width={120}
                handleDecrement={handleDecrement}
                handleIncrement={handleIncrement}
                quantity={quantity}
              />
            ) : (
              <TouchableOpacity
                style={styles.buyOnceButton}
                onPress={handleBuyOnce}>
                {loading ? (
                  <ActivityIndicator size={16} color="#ffffff" />
                ) : (
                  <Text style={styles.buyOnceButtonText}>Buy Once</Text>
                )}
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}
