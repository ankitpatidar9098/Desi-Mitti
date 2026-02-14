# Seed Categories
Category.create([
  { name: 'Herbal Powders', description: 'Pure, organic herbal powders for daily wellness.' },
  { name: 'Masalas', description: 'Authentic spice blends for Indian cooling.' },
  { name: 'Wellness Blends', description: 'Curated mixes for specific health benefits.' }
])

# Seed Products
herbal = Category.find_by(name: 'Herbal Powders')
masala = Category.find_by(name: 'Masalas')

Product.create([
  {
    name: 'Organic Ashwagandha Powder',
    description: 'Relieves stress, boosts energy, and improves concentration. 100% pure and natural.',
    price: 499.00,
    stock: 100,
    image_url: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=2070&auto=format&fit=crop',
    category: herbal
  },
  {
    name: 'Premium Moringa Powder',
    description: 'The miracle tree superfood. Packed with vitamins, minerals, and antioxidants.',
    price: 399.00,
    stock: 150,
    image_url: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=2070&auto=format&fit=crop',
    category: herbal
  },
  {
    name: 'Golden Turmeric Powder',
    description: 'High curcumin content for maximum anti-inflammatory benefits.',
    price: 299.00,
    stock: 200,
    image_url: 'https://images.unsplash.com/photo-1615485925763-867862f80993?q=80&w=2069&auto=format&fit=crop',
    category: masala
  }
])

puts "Seeding done! Created #{Category.count} categories and #{Product.count} products."
