import React, { useState } from 'react';
import { X } from 'lucide-react';

type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
  details: string;
  ingredients: string[];
};

const MENU_DATA: MenuItem[] = [
  {
    id: '1',
    name: 'Truffle Pappardelle',
    description: 'Handmade ribbon pasta with wild mushrooms and black truffle cream.',
    price: '€24',
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Pasta',
    details: 'Our signature dish. The pappardelle is made fresh every morning using organic eggs and double-milled durum wheat semolina. The sauce is a rich reduction of wild porcini, cream, and shaved black truffles from Umbria.',
    ingredients: ['Fresh Pappardelle', 'Wild Mushrooms', 'Black Truffle', 'Parmigiano Reggiano', 'Heavy Cream']
  },
  {
    id: '2',
    name: 'Classic Carbonara',
    description: 'Spaghetti with crispy guanciale, pecorino romano, and black pepper.',
    price: '€18',
    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Pasta',
    details: 'An authentic Roman classic. We use no cream—only the finest Pecorino Romano, organic egg yolks, and perfectly rendered artisanal guanciale, finished with freshly cracked black pepper.',
    ingredients: ['Spaghetti', 'Guanciale', 'Organic Egg Yolks', 'Pecorino Romano', 'Black Pepper']
  },
  {
    id: '3',
    name: 'Margherita Verace',
    description: 'San Marzano tomatoes, fresh mozzarella di bufala, and basil.',
    price: '€16',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Pizza',
    details: 'The queen of pizzas. Dough naturally leavened for 48 hours, topped with sweet San Marzano tomatoes from Campania, fresh buffalo mozzarella, and a drizzle of extra virgin olive oil.',
    ingredients: ['Sourdough Base', 'San Marzano Tomato', 'Mozzarella di Bufala', 'Fresh Basil', 'EVOO']
  },
  {
    id: '4',
    name: 'Diavola',
    description: 'Spicy Calabrian salami, mozzarella, and chili flakes.',
    price: '€19',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Pizza',
    details: 'For those who like it hot. Featuring artisanal spicy salami from Calabria (Spianata) and a touch of our homemade chili oil on a perfectly blistered crust.',
    ingredients: ['Sourdough Base', 'Tomato Sauce', 'Mozzarella', 'Spicy Calabrian Salami', 'Chili Flakes']
  },
  {
    id: '5',
    name: 'Tiramisu',
    description: 'Espresso-soaked ladyfingers with mascarpone cream.',
    price: '€9',
    image: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Dessert',
    details: 'The classic Italian pick-me-up. We use freshly brewed espresso from our artisanal coffee blend, layered with light-as-air mascarpone and dusted with rich cocoa powder.',
    ingredients: ['Ladyfingers', 'Espresso', 'Mascarpone', 'Free-range Eggs', 'Cocoa Powder']
  },
  {
    id: '6',
    name: 'Panna Cotta',
    description: 'Vanilla bean panna cotta with seasonal berry compote.',
    price: '€8',
    image: 'https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'Dessert',
    details: 'A delicate, wobbly cream dessert infused with real Madagascar vanilla beans, topped with a tart and sweet reduction of seasonal mixed berries.',
    ingredients: ['Fresh Cream', 'Madagascar Vanilla', 'Sugar', 'Mixed Berries', 'Mint']
  }
];

const CATEGORIES = ['All', 'Pasta', 'Pizza', 'Dessert'];

export const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const filteredMenu = activeCategory === 'All' 
    ? MENU_DATA 
    : MENU_DATA.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="menu-section">
      <div className="menu-container">
        <div className="menu-header">
          <h2>Our Menu</h2>
          <p>Discover the authentic taste of Italy, prepared with love and the finest ingredients.</p>
        </div>

        <div className="menu-tabs">
          {CATEGORIES.map(category => (
            <button 
              key={category}
              className={`menu-tab ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="menu-grid">
          {filteredMenu.map(item => (
            <div key={item.id} className="menu-card" onClick={() => setSelectedItem(item)}>
              <div className="menu-card-image">
                <img src={item.image} alt={item.name} loading="lazy" />
              </div>
              <div className="menu-card-content">
                <div className="menu-card-title">
                  <h3>{item.name}</h3>
                  <span className="price">{item.price}</span>
                </div>
                <p>{item.description}</p>
                <button className="btn-text">View Details</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedItem && (
        <div className="modal-overlay" onClick={() => setSelectedItem(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedItem(null)}>
              <X size={24} />
            </button>
            
            <div className="modal-body">
              <div className="modal-image">
                <img src={selectedItem.image} alt={selectedItem.name} />
              </div>
              
              <div className="modal-info">
                <div className="modal-header-info">
                  <span className="modal-category">{selectedItem.category}</span>
                  <h3>{selectedItem.name}</h3>
                  <span className="modal-price">{selectedItem.price}</span>
                </div>
                
                <p className="modal-description">{selectedItem.details}</p>
                
                <div className="modal-ingredients">
                  <h4>Ingredients</h4>
                  <ul>
                    {selectedItem.ingredients.map((ing, idx) => (
                      <li key={idx}>{ing}</li>
                    ))}
                  </ul>
                </div>
                
                <button className="btn btn-primary" style={{ marginTop: '2rem', width: '100%', justifyContent: 'center' }}>
                  Order Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
