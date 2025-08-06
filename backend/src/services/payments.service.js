const paystackConfig = require('../config/paystack.config');
const { supabaseAdmin } = require('../config/database.config');
const { generateOrderNumber } = require('../utils/helpers');

const initializePayment = async (orderData) => {
  try {
    const orderNumber = generateOrderNumber();
    
    // Calculate total amount
    const totalAmount = orderData.items.reduce((sum, item) => {
      return sum + (item.customer_price * item.quantity);
    }, 0);

    // Initialize Paystack payment
    const paymentData = {
      email: orderData.customer_email,
      amount: totalAmount * 100, // Convert to kobo
      currency: 'NGN',
      reference: orderNumber,
      callback_url: `${process.env.FRONTEND_URL}/payment/callback`,
      metadata: {
        order_number: orderNumber,
        customer_name: orderData.customer_name,
        customer_phone: orderData.customer_phone,
        shipping_address: orderData.shipping_address,
        items: orderData.items
      }
    };

    const response = await paystackConfig.initializePayment(paymentData);

    // Create order in database
    const { data: order, error: orderError } = await supabaseAdmin
      .from('orders')
      .insert({
        order_number: orderNumber,
        customer_email: orderData.customer_email,
        customer_name: orderData.customer_name,
        customer_phone: orderData.customer_phone,
        shipping_address: orderData.shipping_address,
        total_amount: totalAmount,
        status: 'pending',
        payment_reference: response.data.reference
      })
      .select()
      .single();

    if (orderError) throw orderError;

    // Create order items
    const orderItems = orderData.items.map(item => ({
      order_id: order.id,
      product_id: item.product_id,
      admin_id: item.admin_id,
      quantity: item.quantity,
      customer_price: item.customer_price,
      admin_price: item.admin_price,
      platform_commission: item.customer_price - item.admin_price
    }));

    const { error: itemsError } = await supabaseAdmin
      .from('order_items')
      .insert(orderItems);

    if (itemsError) throw itemsError;

    return {
      order_id: order.id,
      order_number: orderNumber,
      payment_url: response.data.authorization_url,
      reference: response.data.reference
    };
  } catch (error) {
    throw new Error(`Payment initialization failed: ${error.message}`);
  }
};

const verifyPayment = async (reference) => {
  try {
    const response = await paystackConfig.verifyPayment(reference);
    
    if (response.data.status === 'success') {
      // Update order status
      const { data: order, error: orderError } = await supabaseAdmin
        .from('orders')
        .update({ status: 'paid' })
        .eq('payment_reference', reference)
        .select()
        .single();

      if (orderError) throw orderError;

      return { success: true, order };
    } else {
      return { success: false, message: 'Payment verification failed' };
    }
  } catch (error) {
    throw new Error(`Payment verification failed: ${error.message}`);
  }
};

module.exports = {
  initializePayment,
  verifyPayment
};

