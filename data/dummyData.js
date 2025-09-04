export const weddingChecklist = [
  { id: '1', title: 'Venue Booking', completed: false },
  { id: '2', title: 'Photography', completed: false },
  { id: '3', title: 'Catering', completed: false },
  { id: '4', title: 'Mehendi', completed: false },
  { id: '5', title: 'Sangeet', completed: false },
  { id: '6', title: 'Honeymoon Booking', completed: false },
];

export const weddingVenues = [
  {
    id: '1',
    name: 'Grand Palace Hotel',
    location: 'New York',
    priceRange: '2750000',
    capacity: '500 guests',
    image: require('../assets/v1.jpg'), // You'll need to add these images
    description: 'Luxury hotel with beautiful ballroom and garden options.'
  },
  {
    id: '2',
    name: 'Seaside Resort',
    location: 'Malibu',
    priceRange: '3750000',
    capacity: '300 guests',
    image: require('../assets/v2.jpg'),
    description: 'Beautiful beachfront property with stunning ocean views.'
  },
  {
    id: '3',
    name: 'Garden Estate',
    location: 'Napa Valley',
    priceRange: '4750000',
    capacity: '200 guests',
    image: require('../assets/v3.jpg'),
    description: 'Elegant outdoor venue surrounded by vineyards and gardens.'
  },
  {
    id: '4',
    name: 'Urban Loft',
    location: 'San Francisco',
    priceRange: '5750000',
    capacity: '150 guests',
    image: require('../assets/v4.jpeg'),
    description: 'Modern industrial space with city views.'
  },
  {
    id: '5',
    name: 'Country Club',
    location: 'Chicago',
    priceRange: '$$$',
    capacity: '400 guests',
    image: require('../assets/v5.jpeg'),
    description: 'Classic country club with golf course views.'
  },
];