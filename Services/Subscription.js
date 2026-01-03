import api from './API';

export async function createSubscription(subscriptionData) {
  try {
    console.log('Creating subscription with data:', subscriptionData);
    const response = await api.post(
      '/subscriptions/create-subscription',
      subscriptionData,
    );
    // console.log('Subscription creation response:', response.data);
    return response.data;
  } catch (error) {
    console.error(
      'Error creating subscription:',
      error.response?.data || error.message,
    );
    throw error;
  }
}

export async function getSubscriptions(userId) {
  try {
    if (!userId) {
      throw new Error('User ID is required');
    }
    console.log(`Fetching subscriptions for user ID: ${userId}`);
    const response = await api.get(
      `/subscriptions/user/get-all-subscriptions/${userId}`,
    );
    console.log('Subscriptions fetched successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error getting subscriptions:', {
      status: error?.response?.status,
      message: error?.message,
      data: error?.response?.data,
    });
    throw {
      message:
        error?.response?.data?.message ||
        error?.message ||
        'Failed to fetch subscriptions',
      status: error?.response?.status,
    };
  }
}

export async function updateSubscription(subscriptionId, status) {
  try {
    console.log(
      'Updating subscription status:',
      subscriptionId,
      'with status:',
      status,
    );
    const response = await api.patch(`/${subscriptionId}/status`, {status});
    console.log('Subscription status update response:', response.data);
    return response.data;
  } catch (error) {
    console.error(
      'Error updating subscription status:',
      error.response?.data || error.message,
    );
    throw error;
  }
}

// Note: These endpoints are not defined in the router, but keeping them
// in case they're needed elsewhere in the application

export async function cancelSubscription(subscriptionId) {
  try {
    console.log('Cancelling subscription:', subscriptionId);
    const response = await api.delete(`/subscriptions/${subscriptionId}`);
    console.log('Subscription cancellation response:', response.data);
    return response.data;
  } catch (error) {
    console.error(
      'Error cancelling subscription:',
      error.response?.data || error.message,
    );
    throw error;
  }
}

export async function getSubscriptionById(subscriptionId) {
  try {
    console.log('Fetching subscription by ID:', subscriptionId);
    const response = await api.get(`/subscriptions/${subscriptionId}`);
    console.log('Subscription fetch response:', response.data);
    return response.data;
  } catch (error) {
    console.error(
      'Error getting subscription:',
      error.response?.data || error.message,
    );
    throw error;
  }
}
