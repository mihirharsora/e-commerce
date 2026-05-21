import { Component, inject } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CartService } from '../../core/services/cart.service';
import { OrderSummaryComponent } from '../../shared/components/order-summary/order-summary.component';
import { QuantitySelectorComponent } from '../../shared/components/quantity-selector/quantity-selector.component';
import { CartItem } from '../../shared/models/product.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule, OrderSummaryComponent, QuantitySelectorComponent, CurrencyPipe],
  templateUrl: './cart.component.html',
  styles: []
})
export class CartComponent {
  cartService = inject(CartService);

  cartItems = this.cartService.items;
  subtotal = this.cartService.subtotal;
  tax = this.cartService.tax;
  shipping = this.cartService.shipping;
  total = this.cartService.total;
  freeShippingProgress = this.cartService.freeShippingProgress;

  updateQuantity(productId: number, newQty: number) {
    this.cartService.updateQuantity(productId, newQty);
  }

  removeItem(productId: number) {
    this.cartService.removeFromCart(productId);
  }
}
