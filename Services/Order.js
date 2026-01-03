import AsyncStorage from '@react-native-async-storage/async-storage';
import api from './API';

// Create order
export async function createOrder(orderData) {
  try {
    const response = await api.post('/orders/create-order', {
      user: orderData.user,
      items: orderData.items.map(item => ({
        product: item._id,
        quantity: item.quantity,
        price: Number(item.price),
      })),
      totalAmount: Number(orderData.totalAmount),
      deliveryWindow: orderData.deliveryWindow,
      deliveryDate: orderData.deliveryDate,
      shippingAddress: {
        street: orderData.shippingAddress.street,
        city: orderData.shippingAddress.city,
        state: orderData.shippingAddress.state,
        postalCode: orderData.shippingAddress.zipCode,
        country: 'India',
      },
      paymentMethod: orderData.paymentMethod,
    });

    console.log('Order creation response:', response.data);
    return response.data;
  } catch (error) {
    console.error(
      'Error creating order:',
      error.response?.data || error.message,
    );

    if (error.response?.status === 401) {
      throw new Error('Please log in to create orders');
    }

    throw {
      message: error.response?.data?.message || 'Failed to create order',
      status: error.response?.status,
    };
  }
}

// Get all orders for a user
export async function getUserOrders() {
  try {
    console.log('Fetching user orders...');
    const userId = await AsyncStorage.getItem('userId');

    const response = await api.get('/orders/my-orders', {
      user: userId,
    });
    console.log('Orders fetched successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error getting orders:', {
      status: error?.response?.status,
      message: error?.message,
      data: error?.response?.data,
    });

    throw {
      message: error.response?.data?.message || 'Failed to fetch orders',
      status: error.response?.status,
    };
  }
}

// Get single order details
export async function getOrderDetails(orderId) {
  try {
    if (!orderId) {
      throw new Error('Order ID is required');
    }

    console.log(`Fetching order details for ID: ${orderId}`);

    const response = await api.get(`/orders/${orderId}`);
    console.log('Order details fetched successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error getting order details:', {
      status: error?.response?.status,
      message: error?.message,
      data: error?.response?.data,
    });

    throw {
      message: error.response?.data?.message || 'Failed to fetch order details',
      status: error.response?.status,
    };
  }
}

export async function getOrderHistory(orderId) {
  try {
    const response = await api.get(`/orders/${orderId}/status-history`);
    return response.data;
  } catch (error) {
    console.error('Error getting order history:', {
      status: error?.response?.status,
      message: error?.message,
      data: error?.response?.data,
    });

    throw {
      message: error.response?.data?.message || 'Failed to fetch order history',
      status: error.response?.status,
    };
  }
}

// Cancel order
export async function cancelOrder(orderId, body) {
  try {
    if (!orderId) {
      throw new Error('Order ID is required');
    }

    console.log(`Cancelling order with ID: ${orderId}`);
    const userId = await AsyncStorage.getItem('userId');

    const response = await api.put(`/orders/${orderId}/cancel`, {
      ...body,
      user: {
        _id: userId,
      },
    });
    console.log('Order cancelled successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error cancelling order:', {
      status: error?.response?.status,
      message: error?.message,
      data: error?.response?.data,
    });

    throw {
      message: error.response?.data?.message || 'Failed to cancel order',
      status: error.response?.status,
    };
  }
}
