import logo from './logo.svg';
import './App.css';




import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Tabs,
  Tab,
  Box
} from '@mui/material';
import HomePage from './components/HomePage';
import OrderList from './components/OrderList';
import OrderForm from './components/OrderForm';
import CustomerList from './components/CustomerList';
import ProductList from './components/ProductList';
import CustomerForm from './components/CustomerForm';
import ProductForm from './components/ProductForm';

function TabPanel({ children, value, index, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

function App() {
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  return (
    <div className="App">
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Order Management System
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg">
        <Tabs value={tabValue} onChange={handleTabChange} sx={{ mb: 2 }}>
          <Tab label="DashBoard" />
          <Tab label="Orders" />
          <Tab label="Create Order" />
          <Tab label="Customers" />
          <Tab label="Products" />
          <Tab label="Create Products" />
          <Tab label="Create Customers" />
        </Tabs>

        <TabPanel value={tabValue} index={0}>
          <HomePage />
        </TabPanel>

        <TabPanel value={tabValue} index={1}>
          <OrderList />
        </TabPanel>

        <TabPanel value={tabValue} index={2}>
          <OrderForm />
        </TabPanel>

        <TabPanel value={tabValue} index={3}>
          <CustomerList />
        </TabPanel>

        <TabPanel value={tabValue} index={4}>
          <ProductList />
        </TabPanel>

         <TabPanel value={tabValue} index={5}>
    <ProductForm />
  </TabPanel>

  <TabPanel value={tabValue} index={6}>
    <CustomerForm />
  </TabPanel>
      </Container>
    </div>
  );
}

export default App;
