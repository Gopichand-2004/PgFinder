const listings = [
  {
    id: 1,
    ownerId: 2,
    name: "Sri Sai PG",
    area: "Madhapur",
    rent: 6000,
    gender: "boys",
    food: true,
    phone: "9100000001",
    photos: [
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=600",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600"
    ],
    amenities: ["WiFi", "AC", "Laundry", "Parking"],
    description: "Affordable PG near Madhapur metro with home food.",
    totalBeds: 10,
    availableBeds: 4,
    views: 45
  },
  {
    id: 2,
    ownerId: 2,
    name: "Green Valley PG",
    area: "Gachibowli",
    rent: 8000,
    gender: "girls",
    food: true,
    phone: "9100000002",
    photos: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600",
      "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=600"
    ],
    amenities: ["WiFi", "AC", "CCTV", "Power Backup"],
    description: "Safe and secure PG for working women in Gachibowli.",
    totalBeds: 8,
    availableBeds: 0,
    views: 79
  },
  {
    id: 3,
    ownerId: 2,
    name: "Royal Residency",
    area: "Hitech City",
    rent: 10000,
    gender: "any",
    food: false,
    phone: "9100000003",
    photos: [
      "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=600",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600"
    ],
    amenities: ["WiFi", "Gym", "Laundry", "Power Backup"],
    description: "Premium PG near Hitech City for IT professionals.",
    totalBeds: 15,
    availableBeds: 7,
    views: 112
  },
  {
    id: 4,
    ownerId: 2,
    name: "Lakshmi Nivas",
    area: "Kukatpally",
    rent: 5000,
    gender: "boys",
    food: true,
    phone: "9100000004",
    photos: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=600",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600"
    ],
    amenities: ["WiFi", "Laundry", "Parking"],
    description: "Budget friendly PG near JNTU Kukatpally.",
    totalBeds: 6,
    availableBeds: 2,
    views: 33
  },
  {
    id: 5,
    ownerId: 2,
    name: "Comfort Stay PG",
    area: "Madhapur",
    rent: 7500,
    gender: "girls",
    food: false,
    phone: "9100000005",
    photos: [
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=600",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600"
    ],
    amenities: ["WiFi", "AC", "CCTV"],
    description: "Modern PG for girls with 24/7 security in Madhapur.",
    totalBeds: 12,
    availableBeds: 5,
    views: 67
  }
]

export const testUsers = [
  {
    id: 1,
    name: "Rahul Kumar",
    email: "seeker@test.com",
    password: "123456",
    role: "seeker"
  },
  {
    id: 2,
    name: "Ravi Shankar",
    email: "provider@test.com",
    password: "123456",
    role: "provider"
  },
  {
    id: 3,
    name: "Gopi Chand",
    email: "admin@test.com",
    password: "123456",
    role: "admin"
  }
]

export default listings