import { Component, inject, OnInit } from '@angular/core';
import { BrandService } from '../../services/brand.service';
import { Brand } from '../../models/brand';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-brands',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.scss',
})
export class BrandsComponent implements OnInit {
  brands: Brand[] = [];
  private readonly brandService = inject(BrandService);
  ngOnInit(): void {
    this.getAllProducts();
  }
  getAllProducts() {
    this.brandService.getAllBrands().subscribe({
      next: (res) => {
        this.brands = res.data;
      },
    });
  }
}
