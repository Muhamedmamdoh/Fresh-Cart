import { Component, inject, OnInit } from '@angular/core';
import { CategoryService } from '../../../categories/services/category.service';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { Category } from '../../../categories/models/category';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-category-slider',
  imports: [CarouselModule, CommonModule, FormsModule, RouterModule],
  templateUrl: './category-slider.component.html',
  styleUrl: './category-slider.component.scss',
})
export class CategorySliderComponent implements OnInit {
  categories: Category[] = [];
  private categoryService = inject(CategoryService);

  ngOnInit(): void {
    this.getAllCategories();
  }
  customOptions: OwlOptions = {
    loop: true,
    mouseDrag: false,
    touchDrag: false,
    pullDrag: false,
    dots: false,
    navSpeed: 800,
    autoplaySpeed: 300,
    autoplayTimeout: 1000,
    autoplay: true,
    navText: ['', ''],
    responsive: {
      0: {
        items: 7,
      },
    },
    nav: false,
  };

  getAllCategories() {
    this.categoryService.getAllProducts().subscribe({
      next: (res) => {
        this.categories = res.data;
      },
    });
  }
}
