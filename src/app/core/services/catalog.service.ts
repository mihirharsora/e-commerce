import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../../shared/models/product.model';
import { environment } from '../../../environments/environment';

export interface FilterState {
  categories: string[];
  brands: string[];
  searchQuery: string;
}

@Injectable({
  providedIn: 'root'
})
export class CatalogService {
  private http = inject(HttpClient);

  // Primary State
  private rawProducts = signal<Product[]>([]);
  private filters = signal<FilterState>({
    categories: [],
    brands: [],
    searchQuery: ''
  });

  // Load initial data
  constructor() {
    this.fetchProducts();
  }

  private fetchProducts() {
    this.http.get<any>(`${environment.apiUrl}/products?limit=100`).subscribe({
      next: (res) => {
        const mappedProducts = res.products.map((p: any) => this.mapApiProductToDomain(p));
        this.rawProducts.set(mappedProducts);
      },
      error: (err) => console.error('Failed to fetch products', err)
    });
  }

  private mapApiProductToDomain(apiProduct: any): Product {
    // Math to compute original price from discount percentage
    let originalPrice = undefined;
    if (apiProduct.price && apiProduct.discountPercentage) {
      originalPrice = apiProduct.price / (1 - (apiProduct.discountPercentage / 100));
      originalPrice = parseFloat(originalPrice.toFixed(2));
    }

    return {
      id: apiProduct.id,
      title: apiProduct.title,
      price: apiProduct.price,
      originalPrice: originalPrice,
      description: apiProduct.description,
      category: this.mapCategory(apiProduct.category),
      image: apiProduct.thumbnail || (apiProduct.images && apiProduct.images[0]) || '',
      rating: {
        rate: apiProduct.rating,
        count: apiProduct.reviews?.length || Math.floor(Math.random() * 200) + 10
      },
      brand: apiProduct.brand || 'Generic',
      stock: apiProduct.stock
    };
  }

  private mapCategory(apiCategory: string): string {
    const categoryLower = apiCategory.toLowerCase();

    if (['smartphones', 'laptops', 'tablets', 'mobile-accessories'].includes(categoryLower)) return 'Electronics';
    if (['mens-shirts', 'womens-dresses', 'womens-shoes', 'mens-shoes', 'tops'].includes(categoryLower)) return 'Clothing';
    if (['womens-jewellery', 'mens-watches', 'womens-watches'].includes(categoryLower)) return 'Jewelry';
    if (['fragrances', 'skincare', 'beauty'].includes(categoryLower)) return 'Beauty';
    if (['home-decoration', 'furniture', 'kitchen-accessories'].includes(categoryLower)) return 'Home & Living';
    if (['sports-accessories', 'motorcycle', 'vehicle'].includes(categoryLower)) return 'Sports';

    // Fallback based on text matching
    if (categoryLower.includes('shirt') || categoryLower.includes('dress') || categoryLower.includes('shoe')) return 'Clothing';
    if (categoryLower.includes('watch') || categoryLower.includes('jewel')) return 'Jewelry';

    return 'Home & Living'; // Default fallback
  }

  // Exposed State
  activeFilters = this.filters.asReadonly();

  // Hardcoded Categories exactly as expected by UI
  categories: string[] = ["Electronics", "Clothing", "Jewelry", "Home & Living", "Sports", "Beauty"];

  brands = computed(() => {
    const allBrands = this.rawProducts().map(p => p.brand).filter(b => b && b !== 'Generic');
    return [...new Set(allBrands)].sort();
  });

  // Derived State (Computed)
  filteredProducts = computed(() => {
    let result = this.rawProducts();
    const currentFilters = this.filters();

    // Text search
    if (currentFilters.searchQuery) {
      const q = currentFilters.searchQuery.toLowerCase();
      result = result.filter(p => p.title.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q));
    }

    // Category filter
    if (currentFilters.categories.length > 0) {
      result = result.filter(p => currentFilters.categories.includes(p.category));
    }

    // Brand filter
    if (currentFilters.brands.length > 0) {
      result = result.filter(p => currentFilters.brands.includes(p.brand));
    }

    return result;
  });

  featuredProducts = computed(() => {
    // Simply return top 4 rated products as featured
    return [...this.rawProducts()].sort((a, b) => b.rating.rate - a.rating.rate).slice(0, 4);
  });

  // Actions
  getProductById(id: number): Product | undefined {
    return this.rawProducts().find(p => p.id === id);
  }

  getRelatedProducts(category: string, currentProductId: number, limit = 4): Product[] {
    return this.rawProducts()
      .filter(p => p.category === category && p.id !== currentProductId)
      .slice(0, limit);
  }

  updateSearch(query: string) {
    this.filters.update(f => ({ ...f, searchQuery: query }));

    // Server-side search logic
    if (!query) {
      this.fetchProducts();
      return;
    }

    this.http.get<any>(`${environment.apiUrl}/products/search?q=${query}`).subscribe({
      next: (res) => {
        const mappedProducts = res.products.map((p: any) => this.mapApiProductToDomain(p));
        this.rawProducts.set(mappedProducts);
      },
      error: (err) => console.error('Failed to search products', err)
    });
  }

  toggleCategory(category: string) {
    this.filters.update(f => {
      const cats = f.categories.includes(category)
        ? f.categories.filter(c => c !== category)
        : [...f.categories, category];
      return { ...f, categories: cats };
    });
  }

  toggleBrand(brand: string) {
    this.filters.update(f => {
      const brds = f.brands.includes(brand)
        ? f.brands.filter(b => b !== brand)
        : [...f.brands, brand];
      return { ...f, brands: brds };
    });
  }

  clearFilters() {
    this.filters.set({ categories: [], brands: [], searchQuery: '' });
  }
}
