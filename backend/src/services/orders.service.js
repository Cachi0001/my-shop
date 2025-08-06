const { supabaseAdmin } = require('../config/database.config');

const createOrder = async (orderData) => {
  try {
    const { data: order, error } = await supabaseAdmin
      .from('orders')
      .insert(orderData)
      .select()
      .single();

    if (error) throw error;
    return order;
  } catch (error) {
    throw new Error(`Failed to create order: ${error.message}`);
  }
};

const getOrderById = async (orderId) => {
  try {
    const { data: order, error } = await supabaseAdmin
      .from('orders')
      .select(`
        *,
        order_items(
          *,
          products(name, images),
          admins(business_name)
        )
      `)
      .eq('id', orderId)
      .single();

    if (error) throw error;
    return order;
  } catch (error) {
    throw new Error(`Failed to get order: ${error.message}`);
  }
};

const getOrders = async (filters = {}, page = 1, limit = 10) => {
  try {
    const offset = (page - 1) * limit;
    let query = supabaseAdmin
      .from('orders')
      .select('*', { count: 'exact' });

    if (filters.status) {
      query = query.eq('status', filters.status);
    }
    if (filters.customer_email) {
      query = query.ilike('customer_email', `%${filters.customer_email}%`);
    }

    const { data: orders, error, count } = await query
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) throw error;
    return { orders, count };
  } catch (error) {
    throw new Error(`Failed to get orders: ${error.message}`);
  }
};

const updateOrderStatus = async (orderId, status) => {
  try {
    const { data: order, error } = await supabaseAdmin
      .from('orders')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', orderId)
      .select()
      .single();

    if (error) throw error;
    return order;
  } catch (error) {
    throw new Error(`Failed to update order status: ${error.message}`);
  }
};

const getAdminOrders = async (adminId, page = 1, limit = 10) => {
  try {
    const offset = (page - 1) * limit;

    const { data: orders, error, count } = await supabaseAdmin
      .from('order_items')
      .select(`
        *,
        orders!inner(*),
        products(name, images)
      `, { count: 'exact' })
      .eq('admin_id', adminId)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) throw error;
    return { orders, count };
  } catch (error) {
    throw new Error(`Failed to get admin orders: ${error.message}`);
  }
};

module.exports = {
  createOrder,
  getOrderById,
  getOrders,
  updateOrderStatus,
  getAdminOrders
};

