const { sequelize, Product, Category } = require('./src/models');

async function seed() {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    
    const catCount = await Category.count();
    if (catCount === 0) {
      const cat1 = await Category.create({ nombre: 'Laptops' });
      const cat2 = await Category.create({ nombre: 'Monitores' });
      const cat3 = await Category.create({ nombre: 'Periféricos' });

      await Product.bulkCreate([
        { 
          nombre: 'MacBook Pro M3 Max', 
          precio: 3499.00, 
          descripcion: 'La laptop más potente de Apple con chip M3 Max, 36GB RAM y 1TB SSD. Perfecta para edición de video y desarrollo.', 
          imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=1000', 
          categoryId: cat1.id 
        },
        { 
          nombre: 'Monitor LG UltraWide 34"', 
          precio: 450.00, 
          descripcion: 'Monitor curvo ultrawide para máxima productividad, panel IPS con colores precisos.', 
          imageUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=1000', 
          categoryId: cat2.id 
        },
        { 
          nombre: 'Teclado Keychron K2', 
          precio: 95.00, 
          descripcion: 'Teclado mecánico inalámbrico 75% con switches Gateron Brown y retroiluminación RGB.', 
          imageUrl: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=1000', 
          categoryId: cat3.id 
        },
        { 
          nombre: 'Logitech MX Master 3S', 
          precio: 110.00, 
          descripcion: 'El mejor ratón ergonómico para creativos y programadores, con clics silenciosos y rueda MagSpeed.', 
          imageUrl: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=1000', 
          categoryId: cat3.id 
        },
        { 
          nombre: 'Dell XPS 15 OLED', 
          precio: 2100.00, 
          descripcion: 'Laptop premium con pantalla táctil 4K OLED, procesador Intel Core i9 y gráfica RTX 4070.', 
          imageUrl: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=1000', 
          categoryId: cat1.id 
        }
      ]);
      console.log('✅ Base de datos poblada con 5 productos y 3 categorías.');
    } else {
      console.log('⚠️ Las categorías ya existen, no se insertarán datos de prueba para evitar duplicados.');
    }
  } catch (err) {
    console.error('Error poblando BD:', err);
  } finally {
    process.exit(0);
  }
}

seed();
