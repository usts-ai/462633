export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  description: string;
  isNew?: boolean;
  rating: number;
  inStock: boolean;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Chemise élégante en coton bio",
    price: 49.99,
    originalPrice: 69.99,
    category: "vêtements",
    image: "https://images.pexels.com/photos/297933/pexels-photo-297933.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    description: "Chemise en coton bio avec coupe ajustée, parfaite pour toutes les occasions",
    isNew: true,
    rating: 4.8,
    inStock: true
  },
  {
    id: 2,
    name: "Montre connectée SmartTime Pro",
    price: 129.99,
    originalPrice: 159.99,
    category: "électronique",
    image: "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    description: "Montre connectée avec suivi d'activité, notifications et écran OLED",
    isNew: true,
    rating: 4.5,
    inStock: true
  },
  {
    id: 3,
    name: "Sac à dos urbain waterproof",
    price: 79.99,
    originalPrice: 99.99,
    category: "accessoires",
    image: "https://images.pexels.com/photos/1546003/pexels-photo-1546003.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    description: "Sac à dos résistant à l'eau avec compartiment pour ordinateur portable",
    rating: 4.7,
    inStock: true
  },
  {
    id: 4,
    name: "Casque audio sans fil premium",
    price: 149.99,
    originalPrice: 199.99,
    category: "électronique",
    image: "https://images.pexels.com/photos/3394666/pexels-photo-3394666.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    description: "Casque bluetooth avec réduction de bruit active et autonomie de 30h",
    isNew: true,
    rating: 4.9,
    inStock: true
  },
  {
    id: 5,
    name: "Baskets urbaines tendance",
    price: 89.99,
    category: "chaussures",
    image: "https://images.pexels.com/photos/2421374/pexels-photo-2421374.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    description: "Baskets confortables et stylées pour un look urbain décontracté",
    rating: 4.6,
    inStock: true
  },
  {
    id: 6,
    name: "Parfum d'exception Élégance",
    price: 59.99,
    originalPrice: 79.99,
    category: "beauté",
    image: "https://images.pexels.com/photos/965990/pexels-photo-965990.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    description: "Parfum raffiné aux notes boisées et fruitées, tenue longue durée",
    rating: 4.4,
    inStock: false
  },
  {
    id: 7,
    name: "Enceinte portable waterproof",
    price: 69.99,
    category: "électronique",
    image: "https://images.pexels.com/photos/1706694/pexels-photo-1706694.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    description: "Enceinte bluetooth résistante à l'eau avec son immersif 360°",
    isNew: true,
    rating: 4.3,
    inStock: true
  },
  {
    id: 8,
    name: "Lunettes de soleil polarisées",
    price: 119.99,
    originalPrice: 149.99,
    category: "accessoires",
    image: "https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    description: "Lunettes de soleil polarisées avec monture légère et protection UV",
    rating: 4.7,
    inStock: true
  }
];

export const categories = [
  { id: 1, name: "Vêtements", icon: "👕", count: 350 },
  { id: 2, name: "Électronique", icon: "🔌", count: 420 },
  { id: 3, name: "Maison & Jardin", icon: "🏡", count: 280 },
  { id: 4, name: "Sports", icon: "⚽", count: 195 },
  { id: 5, name: "Beauté", icon: "💄", count: 175 },
  { id: 6, name: "Livres", icon: "📚", count: 180 }
];

export const bannerData = [
  {
    id: 1,
    title: "Collection été 2025",
    subtitle: "Découvrez notre nouvelle collection estivale",
    cta: "Achetez maintenant",
    image: "https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
  },
  {
    id: 2,
    title: "Offres spéciales",
    subtitle: "Jusqu'à 50% de réduction sur les articles sélectionnés",
    cta: "Voir les offres",
    image: "https://images.pexels.com/photos/5650026/pexels-photo-5650026.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
  },
  {
    id: 3,
    title: "Nouveautés Tech",
    subtitle: "Les dernières innovations technologiques",
    cta: "Découvrir",
    image: "https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Marie Dupont",
    text: "Je commande régulièrement sur ce site et je suis toujours ravie de la qualité des produits et de la rapidité de livraison !",
    avatar: "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    rating: 5
  },
  {
    id: 2,
    name: "Thomas Martin",
    text: "Service client exceptionnel. J'ai eu un souci avec ma commande et tout a été résolu en moins de 24h.",
    avatar: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    rating: 5
  },
  {
    id: 3,
    name: "Sophie Laurent",
    text: "Des prix compétitifs et une qualité irréprochable. Ce site est devenu ma référence pour tous mes achats en ligne.",
    avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    rating: 4
  }
];

export const stats = [
  { id: 1, label: "Produits", value: "1600+" },
  { id: 2, label: "Clients satisfaits", value: "50K+" },
  { id: 3, label: "Pays livrés", value: "35+" },
  { id: 4, label: "Nouveautés par an", value: "180+" }
];
