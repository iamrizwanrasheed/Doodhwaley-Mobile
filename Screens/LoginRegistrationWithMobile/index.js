import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  TextInput,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import {Formik} from 'formik';
import * as yup from 'yup';
import {APP_NAME} from '../../Constants';
import CustomButtonAuth from '../../Components/AuthStack/CustomButton';
import {styles as authStyles} from '../../styles/auth';
import PhoneInput from '../../Components/PhoneInput';
import {userSignupWithMobile} from '../../Services/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Eye, EyeSlash} from 'phosphor-react-native';
import styles from './styles';

function LoginRegistrationWithMobile({navigation}) {
  const {width, height} = Dimensions.get('window');
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const phoneInput = useRef(null);
  const [code, setCode] = useState(null);

  const handleLogin = async values => {
    try {
      // setShow(true);
      setLoading(true);
      console.log('Login values', values);
      // navigation.navigate("Home");
      console.log('Login successful', values);
      userSignupWithMobile(values.phone, values.password)
        .then(async res => {
          if (res.status === 200) {
            await AsyncStorage.setItem('token', res?.data?.token);
            await AsyncStorage.setItem('userId', res?.data?.user?.id);
            setLoading(false);
            console.log('token', res?.data?.token);
            // Navigate to the main Home stack which contains the drawer
            navigation.navigate('Home', {
              screen: 'HomeScreen',
            });
          }
        })
        .catch(err => {
          setLoading(false);
          alert('Login failed. Please check your credentials and try again.');
        });
    } catch (error) {
      setLoading(false);
    }
  };

  const validationSchema = yup.object().shape({
    phone: yup
      .string()
      .min(10)
      .matches(/^\+?[1-9]\d{1,14}$/, 'Please enter a valid phone number')
      .required('Phone number is required'),
    password: yup
      .string()
      .min(7, 'Password must be at least 8 characters')
      .required('Password is required'),
  });

  return (
    <ScrollView
      style={[authStyles.container, {paddingTop: height * 0.1}]}
      contentContainerStyle={styles.container}>
      <Formik
        initialStatus={{
          phone: '+923224999051',
          password: '12345678',
        }}
        initialValues={{
          phone: '',
          password: '',
        }}
        validationSchema={validationSchema}
        onSubmit={handleLogin}>
        {({
          values,
          handleChange,
          handleSubmit,
          errors,
          touched,
          setFieldValue,
          isValid,
          setFieldTouched,
        }) => (
          <View style={[authStyles.formContainer, {width: width * 0.8}]}>
            <View>
              <Image
                style={authStyles.logo}
                source={require('../../assets/images/logo.png')}
              />
              <Text style={authStyles.title}>{APP_NAME}</Text>
            </View>

            <View
              style={{
                width: width * 0.8,
                marginTop: height * 0.08,
                marginBottom: height * 0.02,
              }}>
              <PhoneInput
                ref={phoneInput}
                defaultCode="PK"
                layout="second"
                containerStyle={[styles.phoneInputContainer]}
                codeContainerStyle={styles.phoneInput}
                inputContainerStyle={{}}
                codeTextStyle={styles.phoneInputText}
                inputStyle={styles.phoneInputText}
                placeholderTextColor="grey"
                maxLength={10}
                keyboardType="numeric"
                onChangeText={text => {
                  setFieldValue('phone', text);
                  setFieldTouched('phone', true);
                }}
                onBlur={() => setFieldTouched('phone', true)}
              />
              {touched.phone && errors.phone && (
                <Text style={authStyles.error}>{errors.phone}</Text>
              )}
              <View style={{position: 'relative'}}>
                <TextInput
                  style={authStyles.passInput}
                  placeholder="Password"
                  secureTextEntry={!show}
                  placeholderTextColor="grey"
                  value={values.password}
                  onChangeText={text => {
                    setFieldValue('password', text);
                    setFieldTouched('password', true);
                  }}
                  onBlur={() => setFieldTouched('password', true)}
                />
                <TouchableOpacity
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: '60%',
                    transform: [{translateX: '-50%'}, {translateY: '-50%'}],
                  }}
                  onPress={() => setShow(!show)}>
                  {show ? (
                    <Eye size={22} color="grey" />
                  ) : (
                    <EyeSlash size={22} color="grey" />
                  )}
                </TouchableOpacity>
              </View>
              {touched.password && errors.password && (
                <Text style={authStyles.error}>{errors.password}</Text>
              )}
            </View>

            <CustomButtonAuth
              title="Login/Register"
              loading={loading}
              onPress={handleSubmit}
              disabled={!isValid}
            />
          </View>
        )}
      </Formik>
      <TouchableOpacity onPress={() => navigation.navigate('Home')}>
        <Text style={styles.exploreText}>Skip to Explore</Text>
      </TouchableOpacity>
      {/* <Loader visible={show} /> */}
    </ScrollView>
  );
}

export default LoginRegistrationWithMobile;
