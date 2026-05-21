import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { AccordionModule } from 'primeng/accordion';
import { QuantitySelectorComponent } from '../../../shared/components/quantity-selector/quantity-selector.component';
import { ProductCardComponent } from '../../../shared/components/product-card/product-card.component';
import { CatalogService } from '../../../core/services/catalog.service';
import { CartService } from '../../../core/services/cart.service';
import { Product } from '../../../shared/models/product.model';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule, AccordionModule, QuantitySelectorComponent, ProductCardComponent, CurrencyPipe],
  templateUrl: './product-detail.component.html',
  styles: []
})
export class ProductDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private catalogService = inject(CatalogService);
  private cartService = inject(CartService);

  product: Product | undefined;
  relatedProducts: Product[] = [];
  selectedQuantity = 1;
  activeImage = '';

  get stars(): number[] {
    return Array.from({ length: 5 }, (_, i) => i + 1);
  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = Number(params['id']);
      if (id) {
        this.product = this.catalogService.getProductById(id);
        if (this.product) {
          this.activeImage = this.product.image;
          this.relatedProducts = this.catalogService.getRelatedProducts(this.product.category, this.product.id);
          this.selectedQuantity = 1;
        }
      }
    });
  }

  onAddToCart() {
    if (this.product) {
      this.cartService.addToCart(this.product, this.selectedQuantity);
    }
  }

  onRelatedAddToCart(product: Product) {
    this.cartService.addToCart(product, 1);
  }
}
