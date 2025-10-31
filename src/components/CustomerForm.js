import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper
} from '@mui/material';
import { customerAPI } from '../services/api';

const CustomerForm = () => {
  const [customerData, setCustomerData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomerData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!customerData.name || !customerData.email) {
      alert('Please fill in all required fields: Name and Email');
      return;
    }

    try {
      await customerAPI.createCustomer(customerData);
      alert('Customer created successfully!');
      // Reset form
      setCustomerData({
        name: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        country: ''
      });
    } catch (error) {
      console.error('Error creating customer:', error);
      alert('Error creating customer');
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ maxWidth: 800, margin: 'auto' }}>
      <Typography variant="h4" gutterBottom>
        Create New Customer
      </Typography>

      <TextField
        name="name"
        label="Customer Name"
        value={customerData.name}
        onChange={handleInputChange}
        fullWidth
        margin="normal"
        required
      />

      <TextField
        name="email"
        label="Email"
        type="email"
        value={customerData.email}
        onChange={handleInputChange}
        fullWidth
        margin="normal"
        required
      />

      <TextField
        name="phone"
        label="Phone Number"
        value={customerData.phone}
        onChange={handleInputChange}
        fullWidth
        margin="normal"
      />

      <TextField
        name="address"
        label="Address"
        value={customerData.address}
        onChange={handleInputChange}
        fullWidth
        margin="normal"
        multiline
        rows={2}
      />

      <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
        <TextField
          name="city"
          label="City"
          value={customerData.city}
          onChange={handleInputChange}
          sx={{ flex: 1 }}
        />

        <TextField
          name="country"
          label="Country"
          value={customerData.country}
          onChange={handleInputChange}
          sx={{ flex: 1 }}
        />
      </Box>

      <Button type="submit" variant="contained" color="primary" size="large" fullWidth>
        Create Customer
      </Button>
    </Box>
  );
};

export default CustomerForm;
