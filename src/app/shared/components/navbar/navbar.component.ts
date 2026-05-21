import { Component, signal, inject, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../../core/services/cart.service';
import { AuthService } from '../../../core/services/auth.service';
import { Router, RouterModule } from '@angular/router';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { OverlayBadgeModule } from 'primeng/overlaybadge';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ButtonModule,
    InputTextModule,
    IconFieldModule,
    InputIconModule,
    OverlayBadgeModule
  ],
  templateUrl: './navbar.component.html',
  styles: [] // No CSS, restricted to Tailwind
})
export class NavbarComponent implements OnInit, OnDestroy {
  private cartService = inject(CartService);
  private router = inject(Router);
  public authService = inject(AuthService);

  cartCount = this.cartService.cartCount;
  currentUser = this.authService.currentUser;
  mobileMenuOpen = signal(false);

  searchSubject = new Subject<string>();

  ngOnInit() {
    this.searchSubject.pipe(
      debounceTime(400),
      distinctUntilChanged()
    ).subscribe(term => {
      this.router.navigate(['/products'], { queryParams: { q: term } });
    });
  }

  ngOnDestroy() {
    this.searchSubject.complete();
  }

  onSearchChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.searchSubject.next(target.value);
  }

  toggleMobileMenu() {
    this.mobileMenuOpen.update(val => !val);
  }
}
