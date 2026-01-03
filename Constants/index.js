import {Platform} from 'react-native';

export const Config = {
  // For physical device, use your computer's IP address
  API_URL:
    __DEV__ && Platform.OS === 'android'
      ? 'http://10.0.2.2:5000/api' // For Android Emulator
      : __DEV__
      ? 'http://localhost:5000/api' // For iOS Simulator
      : 'https://your-production-url.com/api', // For Production
  baseColor: '#34A853',
  // ... other config
};
