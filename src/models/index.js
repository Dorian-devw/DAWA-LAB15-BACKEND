const sequelize = require('../config/database');
const Product = require('./Product');
const Category = require('./Category');
const User = require('./User');
const CartItem = require('./CartItem');
const Order = require('./Order');

// Relaciones
Category.hasMany(Product, { foreignKey: 'categoryId', as: 'products' });
Product.belongsTo(Category, { foreignKey: 'categoryId', as: 'Category' });

User.hasMany(CartItem, { foreignKey: 'userId', as: 'cartItems' });
CartItem.belongsTo(User, { foreignKey: 'userId', as: 'User' });

Product.hasMany(CartItem, { foreignKey: 'productId', as: 'cartItems' });
CartItem.belongsTo(Product, { foreignKey: 'productId', as: 'Product' });

User.hasMany(Order, { foreignKey: 'userId', as: 'orders' });
Order.belongsTo(User, { foreignKey: 'userId', as: 'User' });

module.exports = { sequelize, Product, Category, User, CartItem, Order };
