import React, {useEffect, useState} from 'react';
import {StatusBar, Dimensions, Text, TouchableOpacity} from 'react-native';
import Onboarding from 'react-native-onboarding-swiper';
import {Config} from '../../Constants';
import {Image, StyleSheet, View} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Slider from '../../Components/Slider';

const {height, width} = Dimensions?.get('window');
export default function Intro({navigation}) {
  const [sliderImages] = useState([
    require('../../assets/images/firstImage.png'),
    require('../../assets/images/secondImage.png'),
    require('../../assets/images/thirdImage.png'),
  ]);
  const [text, setText] = useState(true);
  const [pages, setPages] = useState([
    {
      backgroundColor: Config.onboarding1Color,
      image: (
        <Image
          style={styles.image}
          source={require('../../assets/images/intro/1.jpg')}
        />
      ),
      title: 'Fresh and Pure Milk',
      subtitle: 'We bring You Fresh And Pure Milk of the best quality',
    },
    {
      backgroundColor: Config.onboarding2Color,
      image: (
        <Image
          style={styles.image}
          source={require('../../assets/images/intro/2.jpeg')}
        />
      ),
      title: 'Quality Checks',
      subtitle:
        'Our milk goes through quality checks to ensure that you get the healthy product',
    },
    {
      backgroundColor: Config.onboarding3Color,
      image: (
        <Image
          style={styles.image}
          source={require('../../assets/images/intro/3.jpeg')}
        />
      ),
      title: 'Reasonable Price',
      subtitle:
        'We are delivering you high quality milk at a very reasonable price',
    },
  ]);

  const goToRoute = () => {
    navigation.navigate('Login');
  };

  useEffect(() => {
    // const timeout = setTimeout(() => {
    //   setText(!text);
    // }, [3000]);
    async function fetchData() {
      const token = await AsyncStorage.getItem('token');
      if (typeof token === 'string') {
        navigation.navigate('Home');
      }
    }
    fetchData();
    return () => {
      setPages([]);
      // clearTimeout(timeout);
    };
  }, [navigation, text]);

  return (
    <View style={styles.container}>
      <Slider
        images={sliderImages}
        autoPlay={true}
        imageHeight={height / 2}
        autoPlayInterval={3000}
        showBullets={false}
      />
      <View style={styles.welcomeContainer}>
        <Text style={styles.welcomeText}>Welcome to Doodhwala</Text>
        <Text style={styles.welcomeSubText}>
          {text
            ? 'Daily Groceries Delivered \nFresh by 7:30 AM'
            : 'Largest Range of Daily Groceries!'}
        </Text>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <View style={styles.signInContainer}>
            <Text style={styles.signInText}>SIGN IN</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Home')}>
          <Text style={styles.exploreText}>Skip to Explore</Text>
        </TouchableOpacity>
      </View>
    </View>
    // <Onboarding
    //   pages={pages}
    //   onDone={() => {
    //     goToRoute();
    //   }}
    //   onSkip={() => {
    //     goToRoute();
    //   }}
    //   nextLabel={'Next'}
    //   skipLabel={'Skip'}
    // />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  image: {
    height: 300,
    width: 300,
  },
  welcomeContainer: {
    flex: 1,
    marginTop: 50,
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 16,
    fontWeight: 300,
    color: '#828282',
    marginBottom: 20,
  },
  welcomeSubText: {
    fontSize: 16,
    fontWeight: 900,
    textAlign: 'center',
    lineHeight: 20,
    color: '#7B7B7B',
  },
  signInContainer: {
    backgroundColor: Config.baseColor,
    padding: 10,
    borderRadius: 6,
    marginTop: 20,
    width: width / 2,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  signInText: {
    color: '#fff',
  },
  exploreText: {
    color: '#A2A2A2',
    fontWeight: 300,
    fontSize: 20,
    marginTop: 30,
  },
});
