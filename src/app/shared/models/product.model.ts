export interface ProductRating {
  rate: number;
  count: number;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  originalPrice?: number;
  description: string;
  category: string;
  image: string;
  rating: ProductRating;
  brand: string;
  stock: number;
}

export interface CartItem extends Product {
  quantity: number;
}
