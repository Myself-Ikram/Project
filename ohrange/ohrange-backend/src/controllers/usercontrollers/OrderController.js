const Order = require('../../models/userModels/OrderModel');
const Cart = require('../../models/userModels/CartModel')
const Product = require('../../models/vendorModels/ProductsModel')
const User = require('../../models/userModels/UserRegister')

// POST - Create Order
exports.createOrder = async (req, res) => {
  try {
    const { products, userId, paymentMode, grandTotal, ...rest } = req.body;

    if (!products || products.length === 0) {
      return res.status(400).json({ error: "No products in the order." });
    }
    // Fetch first product to get vendorId
    const firstProduct = await Product.findById(products[0].productId);
    if (!firstProduct) {
      return res.status(404).json({ error: "Product not found." });
    }
    const vendorId = firstProduct.vendorId;
    // Validate all products belong to the same vendor
    for (const item of products) {
      const product = await Product.findById(item.productId);
      if (!product) {
        return res.status(404).json({ error: `Product not found: ${item.productId}` });
      }
      if (!product.vendorId.equals(vendorId)) {
        return res.status(400).json({ error: "All products must be from the same vendor." });
      }
    }
    // Fetch user to access wallet
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: "User not found." });
    }

    let paymentStatus = 'pending';

    if (paymentMode === 'wallet') {
      if (user.walletBalance < grandTotal) {
        return res.status(400).json({ error: "Insufficient wallet balance." });
      }

      // Deduct amount from wallet
      user.walletBalance -= grandTotal;
      await user.save();

      paymentStatus = 'paid';
    }

    // Create and save the order
    const order = new Order({
      ...rest,
      userId,
      vendorId,
      products,
      paymentMode,
      paymentStatus,
      grandTotal
    });

    await order.save();

    // Clear user's cart
    await Cart.findOneAndDelete({ user: userId });

    res.status(201).json(order);
  } catch (error) {
    console.error("Create Order Error:", error);
    res.status(500).json({ error: 'Failed to create order', details: error.message });
  }
};

// GET - All Orders
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate('products.productId');
    res.json(orders);
  } catch (error) {
    console.error("Get All Orders Error:", error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
};

// GET - Order by ID
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('products.productId');
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (error) {
    console.error("Get Order By ID Error:", error);
    res.status(500).json({ error: 'Failed to fetch order' });
  }
};

exports.GetordersByUserid = async (req, res) => {
  const { userId } = req.params;
  try {
    const orders = await Order.find({ userId })
      .sort({ createdAt: -1 }) // Sort by latest first
      .populate('products.productId');

    res.json(orders);
  } catch (err) {
    console.error('Error fetching orders:', err);
    res.status(500).json({ message: 'Error fetching orders', error: err });
  }
};
exports.getOrdersByVendor = async (req, res) => {
  try {
    const { vendorId } = req.params; // assuming vendorId comes from URL params

    if (!vendorId) {
      return res.status(400).json({ error: "vendorId is required" });
    }

    // Find orders by vendorId and sort by createdAt descending (recent first)
    const orders = await Order.find({ vendorId })
      .sort({ createdAt: -1 })
      .populate('userId', 'name email')        // optionally populate user info
      .populate('products.productId') // optionally populate product details
      .populate('deliveryBoyId', 'profileImage email username phoneNumber')
    res.status(200).json(orders);
  } catch (error) {
    console.error("Get Orders Error:", error);
    res.status(500).json({ error: 'Failed to fetch orders', details: error.message });
  }
};

// PUT - Update Order
exports.updateOrder = async (req, res) => {
  try {
    const updated = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: 'Order not found' });
    res.json(updated);
  } catch (error) {
    console.error("Update Order Error:", error);
    res.status(400).json({ error: 'Failed to update order' });
  }
};

// DELETE - Delete Order
exports.deleteOrder = async (req, res) => {
  try {
    const deleted = await Order.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Order not found' });
    res.json({ message: 'Order deleted successfully' });
  } catch (error) {
    console.error("Delete Order Error:", error);
    res.status(500).json({ error: 'Failed to delete order' });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { orderStatus } = req.body;

    // Allowed status values
    const validStatuses = ['processing', 'assigned', 'outfordelivery', 'delivered'];

    // Validate input
    if (!orderStatus || !validStatuses.includes(orderStatus)) {
      return res.status(400).json({
        error: 'Invalid or missing orderStatus',
        validStatuses
      });
    }

    // Find and update the order
    const updatedOrder = await Order.findByIdAndUpdate(
      orderId,
      { orderStatus },
      { new: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.status(200).json({ message: 'Order status updated', order: updatedOrder });

  } catch (error) {
    console.error("Update Order Status Error:", error);
    res.status(500).json({ error: 'Failed to update order status', details: error.message });
  }
};
