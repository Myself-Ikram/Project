const express = require('express');
const router = express.Router();
const Cart = require('../../models/userModels/CartModel'); // Adjust the path as needed

exports.AddtoCart = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;

    let cart = await Cart.findOne({ userId });

    if (cart) {
      const productIndex = cart.products.findIndex(p => p.productId.equals(productId));
      if (productIndex > -1) {
        cart.products[productIndex].quantity += quantity || 1;
      } else {
        cart.products.push({ productId, quantity });
      }
    } else {
      cart = new Cart({
        userId,
        products: [{ productId, quantity }]
      });
    }

    await cart.save();
    res.status(200).json(cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

exports.GetcartWithUserid =  async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId }).populate('products.productId');
    if (!cart) return res.status(404).json({ message: 'Cart not found' });
    res.status(200).json(cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

exports.DeleteCart = async (req, res) => {
  try {
    const { userId, productId } = req.params;

    const cart = await Cart.findOne({ userId });
    if (!cart) return res.status(404).json({ message: 'Cart not found' });

    cart.products = cart.products.filter(p => !p.productId.equals(productId));
    await cart.save();

    res.status(200).json(cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

exports.UpdateCartofuser=  async (req, res) => {
  try {
    const { userId, productId } = req.params;
    const { quantity } = req.body;

    const cart = await Cart.findOne({ userId });
    if (!cart) return res.status(404).json({ message: 'Cart not found' });

    const product = cart.products.find(p => p.productId.equals(productId));
    if (!product) return res.status(404).json({ message: 'Product not found in cart' });

    product.quantity = quantity;
    await cart.save();

    res.status(200).json(cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

exports.DeleteAllCartItems =  async (req, res) => {
  const { userId } = req.params;
  try {
    // Find and update the cart by setting products to an empty array
    const updatedCart = await Cart.findOneAndUpdate(
      { userId },
      { $set: { products: [] } },
      { new: true }
    );

    if (!updatedCart) {
      return res.status(404).json({ message: 'Cart not found for this user.' });
    }

    res.status(200).json({ message: 'All items removed from cart.', cart: updatedCart });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
}