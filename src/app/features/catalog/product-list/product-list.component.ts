import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { InputTextModule } from 'primeng/inputtext';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { ChipModule } from 'primeng/chip';
import { PaginatorModule } from 'primeng/paginator';
import { SidebarFilterComponent } from '../components/sidebar-filter/sidebar-filter.component';
import { ProductCardComponent } from '../../../shared/components/product-card/product-card.component';
import { CatalogService } from '../../../core/services/catalog.service';
import { CartService } from '../../../core/services/cart.service';
import { Product } from '../../../shared/models/product.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    CommonModule, RouterModule, FormsModule, BreadcrumbModule, AutoCompleteModule, 
    InputTextModule, IconFieldModule, InputIconModule, ChipModule, PaginatorModule,
    SidebarFilterComponent, ProductCardComponent
  ],
  templateUrl: './product-list.component.html',
  styles: []
})
export class ProductListComponent implements OnInit {
  catalogService = inject(CatalogService);
  cartService = inject(CartService);
  route = inject(ActivatedRoute);

  products = this.catalogService.filteredProducts;
  activeFilters = this.catalogService.activeFilters;

  // Pagination state
  first = signal(0);
  rows = signal(12);

  paginatedProducts = computed(() => {
    const all = this.products();
    const start = this.first();
    const end = start + this.rows();
    return all.slice(start, end);
  });

  sortOptions = [
    { label: 'Featured', value: 'featured' },
    { label: 'Price Low-High', value: 'asc' },
    { label: 'Price High-Low', value: 'desc' },
  ];
  selectedSort: any = this.sortOptions[0];
  filteredSortOptions: any[] = [];

  filterSortOptions(event: any) {
    let filtered: any[] = [];
    let query = event.query;
    for (let option of this.sortOptions) {
      if (option.label.toLowerCase().indexOf(query.toLowerCase()) == 0) {
        filtered.push(option);
      }
    }
    this.filteredSortOptions = filtered;
  }

  ngOnInit() {
    // Read category from query params on load
    this.route.queryParams.subscribe(params => {
      if (params['category']) {
        const currentCategories = this.activeFilters().categories;
        if (!currentCategories.includes(params['category'])) {
           this.catalogService.toggleCategory(params['category']);
        }
      }
      
      if (params['q'] !== undefined && params['q'] !== this.activeFilters().searchQuery) {
        this.catalogService.updateSearch(params['q']);
      }
    });
  }

  onSearchChange(event: any) {
    this.catalogService.updateSearch(event.target.value);
  }

  removeCategoryFilter(category: string) {
    this.catalogService.toggleCategory(category);
  }

  removeBrandFilter(brand: string) {
    this.catalogService.toggleBrand(brand);
  }

  onAddToCart(product: Product) {
    this.cartService.addToCart(product, 1);
  }

  onPageChange(event: any) {
    this.first.set(event.first);
    this.rows.set(event.rows);
    // Smooth scroll to top when page changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
