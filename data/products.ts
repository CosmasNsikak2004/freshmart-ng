export const CATEGORIES = [
  { emoji: '🍎', name: 'Fruits', count: '48 items', slug: 'fruits' },
  { emoji: '🥦', name: 'Vegetables', count: '63 items', slug: 'vegetables' },
  { emoji: '🧃', name: 'Drinks', count: '91 items', slug: 'drinks' },
  { emoji: '🍿', name: 'Snacks', count: '54 items', slug: 'snacks' },
  { emoji: '🧊', name: 'Frozen Foods', count: '29 items', slug: 'frozen' },
  { emoji: '🧹', name: 'Household', count: '77 items', slug: 'household' },
]

export interface Product {
  id: number
  emoji: string
  name: string
  category: string
  price: number
  oldPrice?: number
  rating: number
  reviews: number
  badge?: string
  badgeLabel?: string
}

export const PRODUCTS: Product[] = [
  { id: 1, emoji: '🍅', name: 'Plum Tomatoes — 1 Basket', category: 'vegetables', price: 2800, oldPrice: 3500, rating: 4.8, reviews: 124, badge: 'sale', badgeLabel: '-20%' },
  { id: 2, emoji: '🍌', name: 'Premium Plantain — 1 Bunch', category: 'fruits', price: 1500, rating: 4.7, reviews: 89, badge: 'new', badgeLabel: 'NEW' },
  { id: 3, emoji: '🥤', name: 'Zobo Drink — 1.5L Bottle', category: 'drinks', price: 800, oldPrice: 1000, rating: 4.9, reviews: 203, badge: 'hot', badgeLabel: '🔥 HOT' },
  { id: 4, emoji: '🥑', name: 'Avocado Pear — Pack of 4', category: 'fruits', price: 2200, rating: 4.6, reviews: 67 },
  { id: 5, emoji: '🧃', name: 'Ribena Blackcurrant — 6-Pack', category: 'drinks', price: 3600, oldPrice: 4200, rating: 4.5, reviews: 156, badge: 'sale', badgeLabel: '-14%' },
  { id: 6, emoji: '🍿', name: 'Pringles Original — 165g', category: 'snacks', price: 2500, rating: 4.8, reviews: 198, badge: 'new', badgeLabel: 'NEW' },
  { id: 7, emoji: '🥕', name: 'Carrots — 500g Pack', category: 'vegetables', price: 600, rating: 4.7, reviews: 91 },
  { id: 8, emoji: '🍊', name: 'Valencia Oranges — 6 Pieces', category: 'fruits', price: 1200, oldPrice: 1500, rating: 4.9, reviews: 312, badge: 'sale', badgeLabel: '-20%' },
]

export const TESTIMONIALS = [
  { text: "FreshMart has completely changed how I shop. Tomatoes always fresh, delivery genuinely fast. Ordered at 9AM, had everything by 11AM!", name: "Chiamaka Obi", role: "Homemaker, Port Harcourt", avatar: "CO", color: "#1B6B3A", stars: 5 },
  { text: "I run a small restaurant and need reliable suppliers. FreshMart has been consistent for 6 months. Best prices in PH and vegetables always top quality.", name: "Emeka Adeyemi", role: "Restaurant Owner, GRA Phase 2", avatar: "EA", color: "#2A5DB0", stars: 5 },
  { text: "The WhatsApp ordering is genius. I send a voice note with my list and they sort it out. Like having a personal shopper!", name: "Fatima Bello", role: "Working Mum, Rumuola", avatar: "FB", color: "#8B2FC9", stars: 5 },
  { text: "Tried three other grocery apps before this. FreshMart is the only one that does not substitute items without telling you.", name: "Tunde Awolowo", role: "Engineer, Trans-Amadi", avatar: "TA", color: "#C97A1A", stars: 5 },
  { text: "Skeptical about online grocery shopping but FreshMart proved me wrong. Packaging neat, prices fair, customer service excellent.", name: "Blessing Effiong", role: "Nurse, Ada George", avatar: "BE", color: "#B92D6F", stars: 5 },
  { text: "From ordering to delivery the whole experience is smooth. Very professional, exactly what Port Harcourt needed!", name: "Kelechi Nwachukwu", role: "Software Dev, D-Line", avatar: "KN", color: "#1A8060", stars: 5 },
]

export const DEALS = [
  { emoji: '🥚', name: 'Farm Eggs', off: '10% OFF', price: '₦1,200' },
  { emoji: '🍚', name: 'Basmati Rice 5kg', off: '15% OFF', price: '₦8,500' },
  { emoji: '🛢️', name: 'Palm Oil 4L', off: '8% OFF', price: '₦4,200' },
  { emoji: '🧴', name: 'Morning Fresh', off: '12% OFF', price: '₦1,800' },
]
