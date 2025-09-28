import { Component, inject, OnInit } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { CartDetailsComponent } from '../../components/cart-details/cart-details.component';
import { RouterLink, RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cart-list',
  imports: [
    CartDetailsComponent,
    RouterLink,
    CommonModule,
    FormsModule,
    RouterModule,
  ],
  templateUrl: './cart-list.component.html',
  styleUrl: './cart-list.component.scss',
})
export class CartListComponent implements OnInit {
  cartDetais: any = {} as any;
  isLoaded: boolean = false;
  private readonly cartService = inject(CartService);
  private readonly toaster = inject(ToastrService);

  ngOnInit(): void {
    this.loadCartItem();
  }
  loadCartItem() {
    this.cartService.getLoggedUserCart().subscribe({
      next: (res) => {
        this.cartDetais = res;
        this.isLoaded = true;
      },
    });
  }

  removeItem(productId: string) {
    this.cartService.deleteProductFromCart(productId).subscribe({
      next: (res) => {
        this.toaster.error('product removed!');
        this.cartDetais = res;
        this.cartService.cartCounter.next(res.numOfCartItems);
      },
    });
  }

  updateQuantity(productId: string, count: number) {
    this.cartService.updateCartQuantity(productId, count).subscribe({
      next: (res) => {
        this.toaster.success('product Updated!');
        this.cartDetais = res;
        this.cartService.cartCounter.next(res.numOfCartItems);
      },
    });
  }
}
