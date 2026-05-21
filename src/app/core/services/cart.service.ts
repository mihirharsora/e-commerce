import { Injectable, signal, computed, effect, inject } from '@angular/core';
import { CartItem, Product } from '../../shared/models/product.model';
import { NotificationService } from './notification.service';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private notification = inject(NotificationService);

  // Primary State
  private itemsSignal = signal<CartItem[]>(this.loadCartFromStorage());

  constructor() {
    effect(() => {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('cart_items', JSON.stringify(this.itemsSignal()));
      }
    });
  }

  private loadCartFromStorage(): CartItem[] {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem('cart_items');
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  }

  // Exposed State
  items = this.itemsSignal.asReadonly();

  // Derived State (Computed)
  cartCount = computed(() => this.itemsSignal().reduce((acc, item) => acc + item.quantity, 0));

  subtotal = computed(() => {
    return this.itemsSignal().reduce((total, item) => total + (item.price * item.quantity), 0);
  });

  tax = computed(() => this.subtotal() * 0.08); // 8% tax

  shipping = computed(() => {
    // Free shipping over $100
    const currentSubtotal = this.subtotal();
    if (currentSubtotal === 0) return 0;
    return currentSubtotal >= 100 ? 0 : 9.99;
  });

  freeShippingProgress = computed(() => {
    const currentSubtotal = this.subtotal();
    return currentSubtotal >= 100 ? 100 : (currentSubtotal / 100) * 100;
  });

  total = computed(() => this.subtotal() + this.tax() + this.shipping());

  // Actions
  addToCart(product: Product, quantity = 1) {
    const currentItems = this.itemsSignal();
    const existing = currentItems.find(i => i.id === product.id);
    const prevQuantity = existing?.quantity ?? 0;
    const nextQuantity = existing
      ? Math.min(existing.quantity + quantity, product.stock)
      : Math.min(quantity, product.stock);
    const addedQuantity = Math.max(0, nextQuantity - prevQuantity);

    this.itemsSignal.update(items => {
      if (existing) {
        return items.map(i => i.id === product.id
          ? { ...i, quantity: Math.min(i.quantity + quantity, i.stock) }
          : i);
      }
      return [...items, { ...product, quantity: Math.min(quantity, product.stock) }];
    });

    if (addedQuantity === 0) {
      this.notification.info('Stock limit reached', `${product.title} is at max quantity.`);
      return;
    }

    this.notification.success('Added to cart', `${product.title} x${addedQuantity}`);
  }

  updateQuantity(productId: number, quantity: number) {
    this.itemsSignal.update(items => {
      return items.map(item => {
        if (item.id === productId) {
          return { ...item, quantity: Math.min(Math.max(1, quantity), item.stock) };
        }
        return item;
      });
    });
  }

  removeFromCart(productId: number) {
    const currentItems = this.itemsSignal();
    const removed = currentItems.find(item => item.id === productId);

    this.itemsSignal.update(items => items.filter(item => item.id !== productId));

    if (removed) {
      this.notification.info('Removed from cart', removed.title);
    }
  }

  clearCart() {
    this.itemsSignal.set([]);
  }
}
