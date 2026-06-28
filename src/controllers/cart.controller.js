const { CartItem, Product, Order } = require('../models');

exports.getCart = async (req, res) => {
  try {
    const items = await CartItem.findAll({
      where: { userId: req.user.id },
      include: [{ model: Product, as: 'Product' }],
      order: [['createdAt', 'DESC']]
    });
    res.json({ success: true, data: items });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Error obteniendo el carrito' });
  }
};

exports.addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    
    // Check if item already in cart
    let item = await CartItem.findOne({
      where: { userId: req.user.id, productId }
    });

    if (item) {
      item.quantity += quantity;
      await item.save();
    } else {
      item = await CartItem.create({
        userId: req.user.id,
        productId,
        quantity
      });
    }

    // Return the updated cart
    const items = await CartItem.findAll({
      where: { userId: req.user.id },
      include: [{ model: Product, as: 'Product' }],
      order: [['createdAt', 'DESC']]
    });

    res.json({ success: true, data: items });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Error añadiendo al carrito' });
  }
};

exports.removeFromCart = async (req, res) => {
  try {
    const { id } = req.params;
    await CartItem.destroy({
      where: { id, userId: req.user.id }
    });
    
    const items = await CartItem.findAll({
      where: { userId: req.user.id },
      include: [{ model: Product, as: 'Product' }],
      order: [['createdAt', 'DESC']]
    });

    res.json({ success: true, data: items });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Error eliminando del carrito' });
  }
};

exports.checkout = async (req, res) => {
  try {
    const items = await CartItem.findAll({
      where: { userId: req.user.id },
      include: [{ model: Product, as: 'Product' }]
    });

    if (items.length === 0) {
      return res.status(400).json({ success: false, message: 'El carrito está vacío' });
    }

    const total = items.reduce((sum, item) => sum + (parseFloat(item.Product.precio) * item.quantity), 0);

    const order = await Order.create({
      userId: req.user.id,
      total,
      status: 'PAID'
    });

    // Clear cart
    await CartItem.destroy({
      where: { userId: req.user.id }
    });

    res.json({ success: true, order });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Error procesando el pago' });
  }
};
