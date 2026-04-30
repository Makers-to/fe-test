// src/api.js

let cachedOrders = null;

const generateOrders = () => {
  const statuses = ['Pending', 'Shipped', 'Delivered'];
  return Array.from({ length: 50 }, (_, index) => {
    const id = index + 1;
    const firstNames = ['Alice', 'Bob', 'Charlie', 'Diana', 'Eve', 'Frank', 'Grace', 'Hank', 'Ivy', 'Jack'];
    const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'];
    
    const randomFirstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const randomLastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const totalAmount = parseFloat((Math.random() * 500 + 10).toFixed(2));

    return {
      id,
      customerName: `${randomFirstName} ${randomLastName}`,
      status,
      totalAmount,
    };
  });
};

export const fetchOrders = (searchQuery = '') => {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (!cachedOrders) {
        cachedOrders = generateOrders();
      }
      
      let results = cachedOrders;
      if (searchQuery) {
        results = results.filter(order => 
          order.customerName.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }
      
      resolve(results);
    }, 1500); // 1.5 second artificial delay
  });
};
