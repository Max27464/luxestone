export const products = [
  {
    id: 'celestial-solitaire',
    name: 'Celestial Solitaire Ring',
    price: 28999,
    description: '2CT round brilliant moissanite in 925 sterling silver with 18K white gold plating.',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop',
    inStock: true,
    category: 'rings',
    supplierLink: 'https://aliexpress.com/item/example1'
  },
  {
    id: 'etoile-drops',
    name: 'Étoile Drop Earrings',
    price: 19999,
    description: '1CT each pear-cut moissanite drops. Stunning fire and brilliance.',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop',
    inStock: true,
    category: 'earrings',
    supplierLink: 'https://aliexpress.com/item/example2'
  },
  {
    id: 'infinity-tennis',
    name: 'Infinity Tennis Bracelet',
    price: 45999,
    description: '5CTW round moissanites set in rhodium-plated sterling silver.',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop',
    inStock: true,
    category: 'bracelets',
    supplierLink: 'https://aliexpress.com/item/example3'
  },
  {
    id: 'aurora-halo',
    name: 'Aurora Halo Pendant',
    price: 24999,
    description: '1.5CT cushion-cut center stone surrounded by a halo of moissanites.',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop',
    inStock: true,
    category: 'necklaces',
    supplierLink: 'https://aliexpress.com/item/example4'
  },
  {
    id: 'empress-eternity',
    name: 'Empress Eternity Band',
    price: 37999,
    description: 'Full eternity band with 3CTW emerald-cut moissanites.',
    image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=400&h=400&fit=crop',
    inStock: true,
    category: 'rings',
    supplierLink: 'https://aliexpress.com/item/example5'
  },
  {
    id: 'radiance-studs',
    name: 'Radiance Stud Set',
    price: 14999,
    description: '0.5CT each round brilliant studs. Perfect everyday luxury.',
    image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=400&h=400&fit=crop',
    inStock: true,
    category: 'earrings',
    supplierLink: 'https://aliexpress.com/item/example6'
  }
];

export const getProduct = (id) => products.find(p => p.id === id);

export const formatPrice = (cents) => `$${(cents / 100).toFixed(2)}`;
