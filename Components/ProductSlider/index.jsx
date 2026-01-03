import React, {useState} from 'react';
import {View, Text, Image, ScrollView, TouchableOpacity} from 'react-native';
import styles from './styles';

const ProductSlider = ({
  brand = 'Brand',
  productName = 'Product Name',
  price = 100,
  originalPrice = 100,
  discount = 10,
  discription = 'Discription',
  images = [
    'https://via.placeholder.com/150',
    'https://via.placeholder.com/150',
    'https://via.placeholder.com/150',
  ],
}) => {
  const [image, setImage] = useState(images[0]);
  return (
    <View style={styles.card}>
      <Text style={styles.brand}>{brand}</Text>
      <Text style={styles.productName}>{productName}</Text>
      <View style={styles.priceRow}>
        <Text style={styles.price}>PKR {price}</Text>
        <Text style={styles.originalPrice}>PKR {originalPrice}</Text>
        {discount && <Text style={styles.discount}>{discount}% off</Text>}
      </View>
      <Text style={styles.taxNote}>{discription}</Text>

      <Image
        style={styles.mainImage}
        source={{uri: image}} // replace with actual image URI
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.thumbnailContainer}>
        {images?.map((img, index) => (
          <TouchableOpacity key={index} onPress={() => setImage(img)}>
            <Image source={{uri: img}} style={styles.thumbnail} />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

export default ProductSlider;
