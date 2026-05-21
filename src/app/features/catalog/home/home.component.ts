import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ProductCardComponent } from '../../../shared/components/product-card/product-card.component';
import { CatalogService } from '../../../core/services/catalog.service';
import { CartService } from '../../../core/services/cart.service';
import { Product } from '../../../shared/models/product.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule, InputTextModule, ProductCardComponent],
  templateUrl: './home.component.html',
  styles: [] // Tailwind
})
export class HomeComponent {
  private catalogService = inject(CatalogService);
  private cartService = inject(CartService);

  featuredProducts = this.catalogService.featuredProducts;
  categories = this.catalogService.categories;

  // Map category to accurate public image
  getCategoryImage(category: string): string {
    const iconMap: Record<string, string> = {
      'Electronics': 'Electronic.jpg',
      'Clothing': 'Clothing.jpg',
      'Jewelry': 'Jewelry.jpg',
      'Home & Living': 'Home%26Living.jpg',
      'Sports': 'Sports.jpg',
      'Beauty': 'Beauty.jpg'
    };
    return iconMap[category] || 'Electronic.jpg';
  }

  onAddToCart(product: Product) {
    this.cartService.addToCart(product, 1);
  }
}
