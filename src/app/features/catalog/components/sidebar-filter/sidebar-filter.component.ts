import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CheckboxModule } from 'primeng/checkbox';
import { FormsModule } from '@angular/forms';
import { CatalogService } from '../../../../core/services/catalog.service';

@Component({
  selector: 'app-sidebar-filter',
  standalone: true,
  imports: [CommonModule, CheckboxModule, FormsModule],
  templateUrl: './sidebar-filter.component.html',
  styles: []
})
export class SidebarFilterComponent {
  catalogService = inject(CatalogService);
  
  categories = this.catalogService.categories;
  brands = this.catalogService.brands;
  activeFilters = this.catalogService.activeFilters;

  toggleCategory(category: string) {
    this.catalogService.toggleCategory(category);
  }

  toggleBrand(brand: string) {
    this.catalogService.toggleBrand(brand);
  }
}
