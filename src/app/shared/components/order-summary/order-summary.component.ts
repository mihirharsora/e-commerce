import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { ProgressBarModule } from 'primeng/progressbar';

@Component({
  selector: 'app-order-summary',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule, ProgressBarModule],
  templateUrl: './order-summary.component.html',
  styles: []
})
export class OrderSummaryComponent {
  @Input({ required: true }) subtotal!: number;
  @Input({ required: true }) tax!: number;
  @Input({ required: true }) shipping!: number;
  @Input({ required: true }) total!: number;
  @Input({ required: true }) freeShippingProgress!: number;
  
  @Input() buttonLabel = 'Proceed to Checkout';
  @Input() buttonIcon = 'pi pi-check';
  @Input() showCheckoutButton = true;
  @Input() checkoutRoute = '/checkout';
  
  @Output() actionClick = new EventEmitter<void>();

  onActionClick() {
    this.actionClick.emit();
  }
}
