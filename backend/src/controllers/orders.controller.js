const ordersService = require('../services/orders.service');

const getOrders = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, status, customer_email } = req.query;
    const filters = { status, customer_email };
    
    const result = await ordersService.getOrders(filters, parseInt(page), parseInt(limit));
    
    res.status(200).json({
      success: true,
      data: {
        orders: result.orders,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: result.count,
          pages: Math.ceil(result.count / limit)
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

const getOrderById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const order = await ordersService.getOrderById(id);
    
    res.status(200).json({
      success: true,
      data: { order }
    });
  } catch (error) {
    next(error);
  }
};

const updateOrderStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const order = await ordersService.updateOrderStatus(id, status);
    
    res.status(200).json({
      success: true,
      message: 'Order status updated successfully',
      data: { order }
    });
  } catch (error) {
    next(error);
  }
};

const getAdminOrders = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const result = await ordersService.getAdminOrders(req.user.id, parseInt(page), parseInt(limit));
    
    res.status(200).json({
      success: true,
      data: {
        orders: result.orders,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: result.count,
          pages: Math.ceil(result.count / limit)
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getOrders,
  getOrderById,
  updateOrderStatus,
  getAdminOrders
};

