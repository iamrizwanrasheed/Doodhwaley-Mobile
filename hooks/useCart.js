import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({children}) => {
  const [cartItems, setCartItems] = useState([]);
  const [navigation, setNavigation] = useState(null);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);

  // Load cart items from AsyncStorage on app start
  useEffect(() => {
    loadCartItems();
  }, []);

  const calculateTotals = useCallback(() => {
    const items = cartItems.reduce((acc, item) => acc + item.quantity, 0);
    const price = cartItems.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0,
    );

    setTotalItems(items);
    setTotalPrice(price);
  }, [cartItems]);

  // Calculate totals when cart items change
  useEffect(() => {
    calculateTotals();
  }, [cartItems, calculateTotals]);

  const loadCartItems = async () => {
    try {
      const savedCart = await AsyncStorage.getItem('cart');
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      }
    } catch (error) {
      console.error('Error loading cart items:', error);
    }
  };

  const saveCartItems = async items => {
    try {
      await AsyncStorage.setItem('cart', JSON.stringify(items));
    } catch (error) {
      console.error('Error saving cart items:', error);
    }
  };

  const addToCart = product => {
    const existingItemIndex = cartItems.findIndex(
      item => item._id === product._id,
    );

    if (existingItemIndex >= 0) {
      // Product already in cart, update quantity
      const updatedItems = [...cartItems];
      updatedItems[existingItemIndex].quantity += 1;
      setCartItems(updatedItems);
      saveCartItems(updatedItems);
    } else {
      // Add new product to cart
      const newItem = {
        ...product,
        quantity: 1,
      };
      const updatedItems = [...cartItems, newItem];
      setCartItems(updatedItems);
      saveCartItems(updatedItems);
    }
  };

  const removeFromCart = productId => {
    const updatedItems = cartItems.filter(item => item._id !== productId);
    setCartItems(updatedItems);
    saveCartItems(updatedItems);
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    const updatedItems = cartItems.map(item =>
      item._id === productId ? {...item, quantity} : item,
    );
    setCartItems(updatedItems);
    saveCartItems(updatedItems);
  };

  const clearCart = () => {
    setCartItems([]);
    saveCartItems([]);
  };

  const isInCart = productId => {
    return cartItems.some(item => item._id === productId);
  };

  const getQuantity = productId => {
    const item = cartItems.find(item => item._id === productId);
    return item ? item.quantity : 0;
  };

  const value = {
    cartItems,
    totalItems,
    totalPrice,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isInCart,
    getQuantity,
    navigation,
    setNavigation,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
