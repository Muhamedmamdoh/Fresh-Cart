import { Component, inject, Inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ProductsService } from '../../services/products.service';
import { Products } from '../../models/products';
import { CartService } from '../../../cart/services/cart.service';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-details',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss',
})
export class ProductDetailsComponent implements OnInit {
  id: any;
  product: Products = {} as Products;
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly productService = inject(ProductsService);
  private readonly cartService = inject(CartService);
  private readonly toaster = inject(ToastrService);

  ngOnInit(): void {
    this.getProductId();
    this.getProductDetails();
  }
  getProductId() {
    this.activatedRoute.paramMap.subscribe({
      next: (value) => {
        this.id = value.get('id');
      },
    });
  }

  getProductDetails() {
    this.productService.getProductById(this.id).subscribe({
      next: (res) => {
        this.product = res.data;
        console.log(res);
      },
    });
  }

  addProductToCart(id: string) {
    this.cartService.addProductToCart(id).subscribe({
      next: (res) => {
        if (res.status == 'success') {
          this.toaster.success(res.message, '', {
            progressBar: true,
          });
        }
      },
    });
  }
}
