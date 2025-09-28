import { Component } from '@angular/core';
import { ProductsComponent } from '../../../products/pages/products/products.component';
import { MainSliderComponent } from '../../components/main-slider/main-slider.component';
import { CategorySliderComponent } from '../../components/category-slider/category-slider.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [
    ProductsComponent,
    MainSliderComponent,
    CategorySliderComponent,
    CommonModule,
    FormsModule,
    RouterModule,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {}
