// OrdersContext.js
import React, {createContext, useState, useContext} from 'react';

// 1. Create Context
const OrdersContext = createContext();

// 2. Create Provider Component
export const OrdersProvider = ({children}) => {
  const [orders, setOrders] = useState([]);

  // 3. Add functions to manipulate the orders list
  const setOrdersList = newOrders => {
    setOrders(newOrders);
  };

  const cancelOrder = orderId => {
    // Update the orders list by marking the specific order as canceled
    const updatedOrders = orders.map(order =>
      order.id === orderId ? {...order, status: 'declined'} : order,
    );
    setOrders(updatedOrders); // Update the order list in context
  };

  return (
    <OrdersContext.Provider value={{orders, setOrdersList, cancelOrder}}>
      {children}
    </OrdersContext.Provider>
  );
};

// 4. Custom Hook to use Orders Context
export const useOrders = () => useContext(OrdersContext);
