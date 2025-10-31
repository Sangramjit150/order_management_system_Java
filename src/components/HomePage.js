import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  LinearProgress,
  IconButton,
  Avatar,
  Tooltip
} from '@mui/material';
import {
  ShoppingCart,
  People,
  Inventory,
  AttachMoney,
  TrendingUp,
  Refresh,
  Warning
} from '@mui/icons-material';
import { orderAPI, customerAPI, productAPI } from '../services/api';

const HomePage = () => {
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalCustomers: 0,
    totalProducts: 0,
    totalRevenue: 0,
    recentOrders: [],
    lowStockProducts: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      // Fetch all data in parallel
      const [ordersRes, customersRes, productsRes] = await Promise.all([
        orderAPI.getAllOrders(),
        customerAPI.getAllCustomers(),
        productAPI.getAllProducts()
      ]);

      const orders = ordersRes.data;
      const customers = customersRes.data;
      const products = productsRes.data;

      // Calculate stats
      const totalRevenue = orders.reduce((sum, order) => sum + parseFloat(order.totalAmount || 0), 0);

      const lowStockProducts = products.filter(product =>
        product.stockQuantity < 10
      ).slice(0, 5);

      const recentOrders = orders
        .sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate))
        .slice(0, 5);

      setStats({
        totalOrders: orders.length,
        totalCustomers: customers.length,
        totalProducts: products.length,
        totalRevenue: totalRevenue,
        recentOrders: recentOrders,
        lowStockProducts: lowStockProducts
      });

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      PENDING: 'warning',
      CONFIRMED: 'info',
      SHIPPED: 'primary',
      DELIVERED: 'success',
      CANCELLED: 'error'
    };
    return colors[status] || 'default';
  };

  const getInitials = (name) => {
    return name ? name.charAt(0).toUpperCase() : 'C';
  };

  if (loading) {
    return (
      <Box sx={{ width: '100%' }}>
        <LinearProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" component="h1" fontWeight="bold">
          Order Management Dashboard
        </Typography>
        <IconButton onClick={fetchDashboardData} color="primary">
          <Refresh />
        </IconButton>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: 'primary.main', color: 'white' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="h4" fontWeight="bold">
                    {stats.totalOrders}
                  </Typography>
                  <Typography variant="body2">Total Orders</Typography>
                </Box>
                <ShoppingCart sx={{ fontSize: 40, opacity: 0.8 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: 'secondary.main', color: 'white' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="h4" fontWeight="bold">
                    {stats.totalCustomers}
                  </Typography>
                  <Typography variant="body2">Total Customers</Typography>
                </Box>
                <People sx={{ fontSize: 40, opacity: 0.8 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: 'success.main', color: 'white' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="h4" fontWeight="bold">
                    {stats.totalProducts}
                  </Typography>
                  <Typography variant="body2">Total Products</Typography>
                </Box>
                <Inventory sx={{ fontSize: 40, opacity: 0.8 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: 'warning.main', color: 'white' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="h4" fontWeight="bold">
                    ${stats.totalRevenue.toFixed(2)}
                  </Typography>
                  <Typography variant="body2">Total Revenue</Typography>
                </Box>
                <AttachMoney sx={{ fontSize: 40, opacity: 0.8 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Recent Orders & Low Stock */}
      <Grid container spacing={3}>
        {/* Recent Orders */}
        <Grid item xs={12} md={8}>
          <Card sx={{ borderRadius: 2, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" fontWeight="bold" color="primary">
                  📋 Recent Orders
                </Typography>
                <Chip
                  label={`${stats.recentOrders.length} orders`}
                  size="small"
                  color="primary"
                  variant="outlined"
                />
              </Box>
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ bgcolor: 'grey.50' }}>
                      <TableCell sx={{ fontWeight: 'bold', py: 1.5 }}>Order Details</TableCell>
                      <TableCell sx={{ fontWeight: 'bold', py: 1.5 }}>Customer</TableCell>
                      <TableCell sx={{ fontWeight: 'bold', py: 1.5 }}>Products</TableCell>
                      <TableCell sx={{ fontWeight: 'bold', py: 1.5 }}>Amount</TableCell>
                      <TableCell sx={{ fontWeight: 'bold', py: 1.5 }}>Status</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {stats.recentOrders.map((order) => (
                      <TableRow
                        key={order.id}
                        sx={{
                          '&:hover': {
                            bgcolor: 'action.hover',
                            transition: 'all 0.2s'
                          },
                          transition: 'all 0.2s'
                        }}
                      >
                        <TableCell sx={{ py: 1.5 }}>
                          <Box>
                            <Typography variant="subtitle2" fontWeight="bold" color="primary">
                              {order.orderNumber}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {new Date(order.orderDate).toLocaleDateString()}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell sx={{ py: 1.5 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Avatar
                              sx={{
                                width: 24,
                                height: 24,
                                fontSize: '0.75rem',
                                bgcolor: `hsl(${order.id * 137.508}, 70%, 50%)`
                              }}
                            >
                              {getInitials(order.customerName)}
                            </Avatar>
                            <Typography variant="body2" noWrap sx={{ maxWidth: 100 }}>
                              {order.customerName}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell sx={{ py: 1.5 }}>
                          <Tooltip title={order.productNames} arrow>
                            <Typography variant="body2" noWrap sx={{ maxWidth: 120 }}>
                              {order.productNames && order.productNames.length > 20
                                ? `${order.productNames.substring(0, 20)}...`
                                : order.productNames
                              }
                            </Typography>
                          </Tooltip>
                        </TableCell>
                        <TableCell sx={{ py: 1.5 }}>
                          <Typography variant="body2" fontWeight="bold" color="success.main">
                            ${order.totalAmount}
                          </Typography>
                        </TableCell>
                        <TableCell sx={{ py: 1.5 }}>
                          <Chip
                            label={order.status}
                            color={getStatusColor(order.status)}
                            size="small"
                            variant="outlined"
                            sx={{
                              fontSize: '0.7rem',
                              height: 24,
                              '& .MuiChip-label': { px: 1 }
                            }}
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>

              {stats.recentOrders.length === 0 && (
                <Box sx={{
                  textAlign: 'center',
                  py: 4,
                  color: 'text.secondary'
                }}>
                  <ShoppingCart sx={{ fontSize: 48, opacity: 0.3, mb: 1 }} />
                  <Typography variant="body2">
                    No recent orders
                  </Typography>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Low Stock Alert */}
        <Grid item xs={12} md={4}>
          <Card sx={{
            borderRadius: 2,
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)',
            color: 'white'
          }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" fontWeight="bold">
                  ⚠️ Low Stock Alert
                </Typography>
                <Chip
                  label={stats.lowStockProducts.length}
                  size="small"
                  sx={{
                    color: 'white',
                    bgcolor: 'rgba(255,255,255,0.3)',
                    fontWeight: 'bold'
                  }}
                />
              </Box>

              <Box sx={{ maxHeight: 200, overflow: 'auto' }}>
                {stats.lowStockProducts.map((product) => (
                  <Box
                    key={product.id}
                    sx={{
                      mb: 1.5,
                      p: 1.5,
                      bgcolor: 'rgba(255,255,255,0.15)',
                      borderRadius: 1,
                      border: '1px solid rgba(255,255,255,0.2)',
                      '&:hover': {
                        bgcolor: 'rgba(255,255,255,0.2)',
                        transition: 'all 0.2s'
                      },
                      transition: 'all 0.2s'
                    }}
                  >
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 0.5 }}>
                      <Typography variant="body2" fontWeight="bold" noWrap sx={{ flex: 1, mr: 1 }}>
                        {product.name}
                      </Typography>
                      <Chip
                        label={`${product.stockQuantity} left`}
                        size="small"
                        sx={{
                          color: 'white',
                          bgcolor: 'rgba(255,255,255,0.3)',
                          fontSize: '0.6rem',
                          height: 20,
                          minWidth: 60
                        }}
                      />
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box sx={{ flex: 1 }}>
                        <LinearProgress
                          variant="determinate"
                          value={(product.stockQuantity / 10) * 100}
                          sx={{
                            height: 4,
                            borderRadius: 2,
                            bgcolor: 'rgba(255,255,255,0.3)',
                            '& .MuiLinearProgress-bar': {
                              bgcolor: 'white'
                            }
                          }}
                        />
                      </Box>
                      <Warning sx={{ fontSize: 16, opacity: 0.8 }} />
                    </Box>
                  </Box>
                ))}

                {stats.lowStockProducts.length === 0 && (
                  <Box sx={{
                    textAlign: 'center',
                    py: 3,
                    opacity: 0.8
                  }}>
                    <Inventory sx={{ fontSize: 48, opacity: 0.5, mb: 1 }} />
                    <Typography variant="body2" fontWeight="bold">
                      All products are well stocked! ✅
                    </Typography>
                  </Box>
                )}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default HomePage;
