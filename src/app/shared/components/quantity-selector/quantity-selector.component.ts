import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-quantity-selector',
  standalone: true,
  imports: [CommonModule, ButtonModule],
  templateUrl: './quantity-selector.component.html',
  styles: [] // strictly tailwind
})
export class QuantitySelectorComponent {
  @Input({ required: true }) quantity!: number;
  @Input({ required: true }) max!: number;
  @Output() quantityChange = new EventEmitter<number>();

  decrease() {
    if (this.quantity > 1) {
      this.quantityChange.emit(this.quantity - 1);
    }
  }

  increase() {
    if (this.quantity < this.max) {
      this.quantityChange.emit(this.quantity + 1);
    }
  }
}
