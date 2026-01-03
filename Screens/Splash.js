import React, {useEffect, useState} from 'react';
import {View, Animated, StyleSheet} from 'react-native';
import {APP_NAME, Config} from '../Constants';

export default function MySplash({okay}) {
  const [fadeAnim] = useState(new Animated.Value(0));
  const [xPosition] = useState(new Animated.Value(1000));
  const [yPosition] = useState(new Animated.Value(-1000));

  const fadeIn = () => {
    // Will change fadeAnim value to 1 in 5 seconds
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 2000,
      useNativeDriver: true,
    }).start(() => {
      Animated.spring(yPosition, {
        toValue: 20,
        velocity: 4,
        tension: 2,
        friction: 7,
        useNativeDriver: true,
      }).start(() => {
        Animated.spring(xPosition, {
          toValue: 150,
          velocity: 3,
          tension: 2,
          friction: 8,
          useNativeDriver: true,
        }).start(() => {
          okay(true);
        });
      });
    });
  };

  useEffect(() => {
    fadeIn();
  });

  return (
    <View style={styles.container}>
      <Animated.Image
        source={require('../assets/images/logo.png')}
        style={styles.logo}
        opacity={fadeAnim}
        transform={[{translateX: yPosition}]}
      />
      {/* <Animated.Text source={require("../assets/images/i2.png")} style={{
            width:27,height:27,resizeMode:"contain",    
            position: "absolute",
            bottom: 160,
            left: 0,
            right: 0,transform: [{translateX: yPosition}]}} 
        /> */}
      <Animated.Text style={styles.text} transform={[{translateY: xPosition}]}>
        {APP_NAME}
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
  },
  text: {
    fontSize: 20,
    alignSelf: 'center',
    color: Config.baseColor,
    position: 'absolute',
    fontFamily: `${Config.font}_bold`,
  },
});
