import React, { useState, useEffect } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton
} from '@mui/material';
import { Add, Delete } from '@mui/icons-material';
import { orderAPI, customerAPI, productAPI } from '../services/api';

const OrderForm = () => {
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [orderItems, setOrderItems] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetchCustomers();
    fetchProducts();
  }, []);

  const fetchCustomers = async () => {
    try {
      const response = await customerAPI.getAllCustomers();
      setCustomers(response.data);
    } catch (error) {
      console.error('Error fetching customers:', error);
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await productAPI.getAllProducts();
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const addOrderItem = () => {
    const product = products.find(p => p.id === selectedProduct);
    // FIX: Check if quantity is a valid number
    if (product && quantity > 0 && !isNaN(quantity)) {
      const newItem = {
        productId: product.id,
        productName: product.name,
        quantity: quantity,
        unitPrice: product.price
      };
      setOrderItems([...orderItems, newItem]);
      setSelectedProduct('');
      setQuantity(1);
    }
  };

  const removeOrderItem = (index) => {
    const newItems = orderItems.filter((_, i) => i !== index);
    setOrderItems(newItems);
  };

  const calculateTotal = () => {
    return orderItems.reduce((total, item) => {
      return total + (item.unitPrice * item.quantity);
    }, 0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedCustomer || orderItems.length === 0) {
      alert('Please select a customer and add at least one product');
      return;
    }

    const orderData = {
      customerId: parseInt(selectedCustomer),
      items: orderItems
    };

    try {
      await orderAPI.createOrder(orderData);
      alert('Order created successfully!');
      // Reset form
      setSelectedCustomer('');
      setOrderItems([]);
    } catch (error) {
      console.error('Error creating order:', error);
      alert('Error creating order');
    }
  };

  // FIX: Handle quantity change properly to avoid NaN
  const handleQuantityChange = (e) => {
    const value = e.target.value;
    // If empty string, set to 1. Otherwise parse as integer
    if (value === '') {
      setQuantity(1);
    } else {
      const numValue = parseInt(value);
      setQuantity(isNaN(numValue) ? 1 : numValue);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ maxWidth: 800, margin: 'auto' }}>
      <Typography variant="h4" gutterBottom>
        Create New Order
      </Typography>

      <TextField
        select
        label="Customer"
        value={selectedCustomer}
        onChange={(e) => setSelectedCustomer(e.target.value)}
        fullWidth
        margin="normal"
        required
      >
        {customers.map((customer) => (
          <MenuItem key={customer.id} value={customer.id}>
            {customer.name} - {customer.email}
          </MenuItem>
        ))}
      </TextField>

      <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
        Order Items
      </Typography>

      <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
        <TextField
          select
          label="Product"
          value={selectedProduct}
          onChange={(e) => setSelectedProduct(e.target.value)}
          sx={{ flex: 2 }}
        >
          {products.map((product) => (
            <MenuItem key={product.id} value={product.id}>
              {product.name} - ${product.price} (Stock: {product.stockQuantity})
            </MenuItem>
          ))}
        </TextField>

        <TextField
          type="number"
          label="Quantity"
          value={quantity}
          onChange={handleQuantityChange} // FIX: Use the safe handler
          sx={{ flex: 1 }}
          inputProps={{ min: 1 }}
        />

        <Button
          variant="outlined"
          startIcon={<Add />}
          onClick={addOrderItem}
          sx={{ flex: 1 }}
          disabled={!selectedProduct || quantity < 1 || isNaN(quantity)} // FIX: Add validation
        >
          Add Item
        </Button>
      </Box>

      {orderItems.length > 0 && (
        <TableContainer component={Paper} sx={{ mb: 2 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Product</TableCell>
                <TableCell>Quantity</TableCell>
                <TableCell>Unit Price</TableCell>
                <TableCell>Subtotal</TableCell>
                <TableCell>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {orderItems.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>{item.productName}</TableCell>
                  <TableCell>{item.quantity}</TableCell>
                  <TableCell>${item.unitPrice}</TableCell>
                  <TableCell>${(item.unitPrice * item.quantity).toFixed(2)}</TableCell>
                  <TableCell>
                    <IconButton onClick={() => removeOrderItem(index)} color="error">
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
              <TableRow>
                <TableCell colSpan={3} align="right">
                  <strong>Total:</strong>
                </TableCell>
                <TableCell colSpan={2}>
                  <strong>${calculateTotal().toFixed(2)}</strong>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <Button
        type="submit"
        variant="contained"
        color="primary"
        size="large"
        disabled={!selectedCustomer || orderItems.length === 0}
      >
        Create Order
      </Button>
    </Box>
  );
};

export default OrderForm;
