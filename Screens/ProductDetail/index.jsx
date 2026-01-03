import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import styles from './styles';
import ProductSlider from '../../Components/ProductSlider';
import {ArrowLeft} from 'phosphor-react-native';
function ProductDetail({route, navigation}) {
  const {product} = route.params;
  console.log('product', product);
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Product Detail</Text>
        {/* <TouchableOpacity style={styles.cartIcon}>
          <ShoppingCart size={24} color="#f57c00" />
          <View style={styles.cartBadge}>
            <Text style={styles.cartBadgeText}>6</Text>
          </View>
        </TouchableOpacity> */}
      </View>
      <ProductSlider
        brand={product?.brand}
        productName={product?.name}
        price={product?.price}
        originalPrice={product?.price}
        discount={product?.discount}
        discription={product?.description}
        images={[product?.image]}
      />
    </View>
  );
}

export default ProductDetail;
