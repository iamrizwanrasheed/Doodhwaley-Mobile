// withAuth.js
import React, {useEffect, useState} from 'react';
import {ActivityIndicator, View} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/native';

const withAuth = WrappedComponent => {
  return function AuthenticatedComponent(props) {
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const navigation = useNavigation();

    useEffect(() => {
      const checkAuth = async () => {
        try {
          const token = await AsyncStorage.getItem('token');
          if (token) {
            setIsAuthenticated(true);
          } else {
            navigation.reset({
              index: 0,
              routes: [{name: 'Login'}],
            });
          }
        } catch (err) {
          console.error('Auth check failed', err);
          navigation.reset({
            index: 0,
            routes: [{name: 'Login'}],
          });
        } finally {
          setLoading(false);
        }
      };

      checkAuth();
    }, [navigation]);

    if (loading) {
      return (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <ActivityIndicator size="large" color="#0000ff" />
        </View>
      );
    }

    return isAuthenticated ? <WrappedComponent {...props} /> : null;
  };
};

export default withAuth;
