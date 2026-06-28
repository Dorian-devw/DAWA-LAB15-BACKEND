const { sequelize, Product, Category, User } = require('./src/models');

async function resetAndSeed() {
  try {
    await sequelize.authenticate();
    console.log('Conectado a la base de datos. Reiniciando desde cero...');
    
    // Esto borra absolutamente todas las tablas y las vuelve a crear limpias
    await sequelize.sync({ force: true });
    console.log('✅ Todas las tablas (incluyendo usuarios) han sido eliminadas y recreadas limpiamente.');

    // Seed data
    const cat1 = await Category.create({ nombre: 'Laptops' });
    const cat2 = await Category.create({ nombre: 'Monitores' });
    const cat3 = await Category.create({ nombre: 'Periféricos' });

    await Product.bulkCreate([
      // Laptops
      { 
        nombre: 'MacBook Pro M3 Max', 
        precio: 3499.00, 
        descripcion: 'La laptop más potente de Apple con chip M3 Max, 36GB RAM y 1TB SSD. Perfecta para edición de video y desarrollo.', 
        imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=1000', 
        categoryId: cat1.id 
      },
      { 
        nombre: 'Dell XPS 15 OLED', 
        precio: 2100.00, 
        descripcion: 'Laptop premium con pantalla táctil 4K OLED, procesador Intel Core i9 y gráfica RTX 4070.', 
        imageUrl: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=1000', 
        categoryId: cat1.id 
      },
      {
        nombre: 'ASUS ROG Zephyrus G14',
        precio: 1600.00,
        descripcion: 'Laptop gamer ultraportátil con Ryzen 9 y RTX 4060. Diseño elegante y pantalla Nebula Display.',
        imageUrl: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&q=80&w=1000',
        categoryId: cat1.id
      },
      {
        nombre: 'Lenovo ThinkPad X1 Carbon',
        precio: 1850.00,
        descripcion: 'La laptop ejecutiva por excelencia. Teclado insuperable, chasis de fibra de carbono y batería de larga duración.',
        imageUrl: 'https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?auto=format&fit=crop&q=80&w=1000',
        categoryId: cat1.id
      },
      
      // Monitores
      { 
        nombre: 'Monitor LG UltraWide 34"', 
        precio: 450.00, 
        descripcion: 'Monitor curvo ultrawide para máxima productividad, panel IPS con colores precisos.', 
        imageUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=1000', 
        categoryId: cat2.id 
      },
      {
        nombre: 'Monitor Gamer Alienware 27"',
        precio: 750.00,
        descripcion: 'Monitor QD-OLED de 360Hz para eSports competitivos y tiempos de respuesta de 0.03ms.',
        imageUrl: 'https://images.unsplash.com/photo-1552831388-6a0b3575b32a?auto=format&fit=crop&q=80&w=1000',
        categoryId: cat2.id
      },
      {
        nombre: 'Samsung Odyssey G9 49"',
        precio: 1300.00,
        descripcion: 'El monitor ultrapanorámico definitivo para inmersión total en simuladores y juegos AAA.',
        imageUrl: 'https://images.unsplash.com/photo-1616763355548-1b606f439fce?auto=format&fit=crop&q=80&w=1000',
        categoryId: cat2.id
      },
      {
        nombre: 'ASUS ProArt Display 27"',
        precio: 600.00,
        descripcion: 'Monitor para diseñadores y fotógrafos con 100% sRGB y Calman Verified.',
        imageUrl: 'https://images.unsplash.com/photo-1542393545-10f5cde2c810?auto=format&fit=crop&q=80&w=1000',
        categoryId: cat2.id
      },

      // Periféricos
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
        nombre: 'Audífonos Sony WH-1000XM5',
        precio: 350.00,
        descripcion: 'Audífonos over-ear con la mejor cancelación de ruido de la industria y audio de alta resolución.',
        imageUrl: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=1000',
        categoryId: cat3.id
      },
      {
        nombre: 'Webcam Elgato Facecam',
        precio: 170.00,
        descripcion: 'Webcam Full HD a 60fps reales con lentes premium para streaming profesional.',
        imageUrl: 'https://images.unsplash.com/photo-1598986646512-9330bcc4c0dc?auto=format&fit=crop&q=80&w=1000',
        categoryId: cat3.id
      },
      {
        nombre: 'Micrófono Shure SM7B',
        precio: 399.00,
        descripcion: 'El legendario micrófono dinámico vocal usado en los mejores podcasts y estudios de radio.',
        imageUrl: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=1000',
        categoryId: cat3.id
      },
      {
        nombre: 'Stream Deck MK.2',
        precio: 150.00,
        descripcion: 'Controlador de estudio con 15 teclas LCD personalizables para disparar acciones con un solo toque.',
        imageUrl: 'https://images.unsplash.com/photo-1621259182978-fbf93132d53d?auto=format&fit=crop&q=80&w=1000',
        categoryId: cat3.id
      },
      {
        nombre: 'Mousepad Corsair MM700 RGB',
        precio: 60.00,
        descripcion: 'Alfombrilla extendida de tela con bordes RGB dinámicos y superficie de deslizamiento rápido.',
        imageUrl: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&q=80&w=1000',
        categoryId: cat3.id
      }
    ]);
    
    console.log('✅ Productos y categorías creados con éxito.');
    console.log('ℹ️ NOTA: Ahora no hay usuarios. El primer usuario que registres desde el frontend será automáticamente ADMIN.');
  } catch (err) {
    console.error('Error:', err);
  } finally {
    process.exit(0);
  }
}

resetAndSeed();
