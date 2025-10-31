import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper
} from '@mui/material';
import { productAPI } from '../services/api';

const ProductForm = () => {
  const [productData, setProductData] = useState({
    name: '',
    description: '',
    price: '',
    stockQuantity: '',
    sku: '',
    imageUrl: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProductData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!productData.name || !productData.price) {
      alert('Please fill in all required fields: Name and Price');
      return;
    }

    const submitData = {
      ...productData,
      price: parseFloat(productData.price),
      stockQuantity: parseInt(productData.stockQuantity) || 0
    };

    try {
      await productAPI.createProduct(submitData);
      alert('Product created successfully!');
      // Reset form
      setProductData({
        name: '',
        description: '',
        price: '',
        stockQuantity: '',
        sku: '',
        imageUrl: ''
      });
    } catch (error) {
      console.error('Error creating product:', error);
      alert('Error creating product');
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ maxWidth: 800, margin: 'auto' }}>
      <Typography variant="h4" gutterBottom>
        Create New Product
      </Typography>

      <TextField
        name="name"
        label="Product Name"
        value={productData.name}
        onChange={handleInputChange}
        fullWidth
        margin="normal"
        required
      />

      <TextField
        name="description"
        label="Description"
        value={productData.description}
        onChange={handleInputChange}
        fullWidth
        margin="normal"
        multiline
        rows={3}
      />

      <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
        <TextField
          name="price"
          label="Price"
          type="number"
          value={productData.price}
          onChange={handleInputChange}
          sx={{ flex: 1 }}
          required
          inputProps={{ step: "0.01", min: "0" }}
        />

        <TextField
          name="stockQuantity"
          label="Stock Quantity"
          type="number"
          value={productData.stockQuantity}
          onChange={handleInputChange}
          sx={{ flex: 1 }}
          inputProps={{ min: "0" }}
        />
      </Box>



      <Button type="submit" variant="contained" color="primary" size="large" fullWidth>
        Create Product
      </Button>
    </Box>
  );
};

export default ProductForm;
