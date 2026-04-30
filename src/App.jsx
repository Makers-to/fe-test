import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import SearchInput from './components/SearchInput';
import OrderSummary from './components/OrderSummary';
import OrderTable from './components/OrderTable';
import { fetchOrders } from './api';

function App() {
  const [orders, setOrders] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  
  useEffect(() => {
    const loadOrders = async () => {
      const data = await fetchOrders(searchQuery);
      setOrders(data);
    };

    loadOrders();
  }, [searchQuery]);

  return (
    <Layout>
      <SearchInput searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <OrderSummary orders={orders} />
      <OrderTable orders={orders} />
    </Layout>
  );
}

export default App;
