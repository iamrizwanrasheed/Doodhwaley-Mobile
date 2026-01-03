import AsyncStorage from '@react-native-async-storage/async-storage';
import api from './API';

// Get user's cart
export const getCart = async () => {
  try {
    const response = await api.get('/cart/getCart');
    console.log('Cart fetched successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error(
      'Error fetching cart:',
      error.response?.data || error.message,
    );
    throw {
      message: error.response?.data?.message || 'Failed to fetch cart',
      status: error.response?.status,
    };
  }
};

// Add item to cart
export const addToCart = async productData => {
  try {
    const {productId, quantity, size} = productData;

    if (!productId || !quantity || !size) {
      throw new Error('Product ID, quantity and size are required');
    }

    const response = await api.post('/cart/addToCart', {
      productId,
      quantity,
      size,
    });

    console.log('Product added to cart:', response.data);
    return response.data;
  } catch (error) {
    console.error(
      'Error adding to cart:',
      error.response?.data || error.message,
    );
    throw {
      message: error.response?.data?.message || 'Failed to add item to cart',
      status: error.response?.status,
    };
  }
};

// Update cart item quantity
export const updateCartItem = async (itemId, quantity, userId) => {
  try {
    if (!itemId || quantity === undefined) {
      throw new Error('Item ID and quantity are required');
    }

    const response = await api.put('/cart/updateCartItem', {
      itemId,
      quantity,
      user: {
        id: userId,
      },
    });

    console.log('Cart item updated:', response.data);
    return response.data;
  } catch (error) {
    console.error(
      'Error updating cart:',
      error.response?.data || error.message,
    );
    throw {
      message: error.response?.data?.message || 'Failed to update cart item',
      status: error.response?.status,
    };
  }
};

// Remove item from cart
export const removeFromCart = async itemId => {
  try {
    if (!itemId) {
      throw new Error('Item ID is required');
    }

    const response = await api.delete(`/cart/removeItem/${itemId}`);
    console.log('Item removed from cart:', response.data);
    return response.data;
  } catch (error) {
    console.error(
      'Error removing from cart:',
      error.response?.data || error.message,
    );
    throw {
      message:
        error.response?.data?.message || 'Failed to remove item from cart',
      status: error.response?.status,
    };
  }
};

// Clear entire cart
export const clearCart = async () => {
  const userId = await AsyncStorage.getItem('userId');
  try {
    const response = await api.delete('/cart/clearCart', {
      id: userId,
    });
    console.log('Cart cleared:', response.data);
    return response.data;
  } catch (error) {
    console.error(
      'Error clearing cart:',
      error.response?.data || error.message,
    );
    throw {
      message: error.response?.data?.message || 'Failed to clear cart',
      status: error.response?.status,
    };
  }
};

// Example usage of how to handle cart data
export const calculateCartTotals = cart => {
  if (!cart || !cart.items) return {totalAmount: 0, totalItems: 0};

  return {
    totalAmount: cart.items.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    ),
    totalItems: cart.items.reduce((total, item) => total + item.quantity, 0),
  };
};
