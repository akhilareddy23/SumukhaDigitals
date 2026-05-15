const Order = require('../models/Order');
const Product = require('../models/Product');
const razorpay = require('../config/razorpay');
const crypto = require('crypto');

exports.createOrder = async (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod, couponCode, discount } = req.body;
    if (!items || items.length === 0) return res.status(400).json({ message: 'No order items' });

    let itemsTotal = 0;
    const orderItems = [];
    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product) return res.status(404).json({ message: `Product not found` });
      let itemPrice = product.price;
      (item.selectedVariants || []).forEach(v => { itemPrice += v.priceModifier || 0; });
      const subtotal = itemPrice * item.quantity;
      itemsTotal += subtotal;
      orderItems.push({ product: product._id, name: product.name, image: product.images[0]?.url || '', price: itemPrice, quantity: item.quantity, selectedVariants: item.selectedVariants || [], subtotal });
    }

    const shippingCost = itemsTotal >= 500 ? 0 : 50;
    const taxAmount = Math.round(itemsTotal * 0.18);
    const totalAmount = itemsTotal + shippingCost + taxAmount - (discount || 0);

    const order = await Order.create({ user: req.user._id, items: orderItems, shippingAddress, paymentMethod, couponCode: couponCode || '', discount: discount || 0, itemsTotal, shippingCost, taxAmount, totalAmount });
    res.status(201).json(order);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

exports.createRazorpayOrder = async (req, res) => {
  try {
    const { amount, orderId } = req.body;
    const razorpayOrder = await razorpay.orders.create({ amount: Math.round(amount * 100), currency: 'INR', receipt: orderId });
    res.json(razorpayOrder);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

exports.verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body;
    const sign = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSign = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET).update(sign).digest('hex');
    if (razorpay_signature !== expectedSign) return res.status(400).json({ message: 'Payment verification failed' });

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    order.isPaid = true; order.paidAt = Date.now(); order.status = 'confirmed';
    order.paymentResult = { razorpay_order_id, razorpay_payment_id, razorpay_signature };
    await order.save();
    res.json({ message: 'Payment verified', order });
  } catch (error) { res.status(500).json({ message: error.message }); }
};

exports.getMyOrders = async (req, res) => {
  try { const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 }); res.json(orders); }
  catch (error) { res.status(500).json({ message: error.message }); }
};

exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email phone');
    if (!order) return res.status(404).json({ message: 'Order not found' });
    if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') return res.status(403).json({ message: 'Not authorized' });
    res.json(order);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

exports.getAllOrders = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const query = {}; if (status) query.status = status;
    const skip = (Number(page) - 1) * Number(limit);
    const [orders, total] = await Promise.all([
      Order.find(query).populate('user', 'name email').sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      Order.countDocuments(query),
    ]);
    res.json({ orders, page: Number(page), pages: Math.ceil(total / Number(limit)), total });
  } catch (error) { res.status(500).json({ message: error.message }); }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    order.status = req.body.status;
    if (req.body.status === 'delivered') order.deliveredAt = Date.now();
    await order.save();
    res.json(order);
  } catch (error) { res.status(500).json({ message: error.message }); }
};
