import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { WishlistProduct } from '../../models/wishlist';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../../../cart/services/cart.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-wishlist-details',
  imports: [CommonModule, RouterModule],
  templateUrl: './wishlist-details.component.html',
  styleUrl: './wishlist-details.component.scss',
})
export class WishlistDetailsComponent {
  @Input() product: WishlistProduct = {} as WishlistProduct;
  @Output() removeFromWishlist = new EventEmitter<string>();
  @Output() addToWishlist = new EventEmitter<string>();
  @Output() addToCart = new EventEmitter<string>();
  private readonly toaster = inject(ToastrService);

  private readonly cartService = inject(CartService);
  onAddToWishlist() {
    this.addToWishlist.emit(this.product._id);
  }

  onRemoveFromWishlist() {
    this.removeFromWishlist.emit(this.product._id);
  }

  onAddToCart() {
    this.addToCart.emit(this.product._id);
  }
}
