import { Component, inject, signal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { StepperModule } from 'primeng/stepper';
import { InputTextModule } from 'primeng/inputtext';
import { RadioButtonModule } from 'primeng/radiobutton';
import { CartService } from '../../../core/services/cart.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, ButtonModule, StepperModule, InputTextModule, RadioButtonModule, CurrencyPipe],
  templateUrl: './checkout.component.html',
  styles: []
})
export class CheckoutComponent {
  private cartService = inject(CartService);
  private notify = inject(NotificationService);

  cartItems = this.cartService.items;
  subtotal = this.cartService.subtotal;
  tax = this.cartService.tax;
  shipping = this.cartService.shipping;
  total = this.cartService.total;

  activeStep = signal(1);

  shippingDetails = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: ''
  };

  paymentMethod = 'credit-card';

  orderNumber = '';

  goToPayment() {
    // Normally validate form here
    this.activeStep.set(2);
  }

  placeOrder() {
    // Normally process payment and submit order
    this.orderNumber = 'ORD-' + Math.floor(Math.random() * 1000000);
    this.activeStep.set(3);
    this.cartService.clearCart();
    this.notify.success('Order placed', `Your order ${this.orderNumber} is confirmed.`);
  }
}
