import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { Products } from '../../models/products';
import { RouterLink, RouterModule } from '@angular/router';
import { WishlistService } from '../../../wishlist/services/wishlist.service';
import { ToastrService } from 'ngx-toastr';
import { WishlistProduct } from '../../../wishlist/models/wishlist';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink, CommonModule, FormsModule, RouterModule],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss',
})
export class ProductCardComponent {
  wishlistIcon: boolean = false;
  private readonly wishlistService = inject(WishlistService);
  private readonly toaster = inject(ToastrService);

  @Input() product: Products = {} as Products;

  @Output() addProductToCart: EventEmitter<string> = new EventEmitter<string>();

  ngOnInit() {
    const wishlist: string[] = JSON.parse(
      localStorage.getItem('wishlist') || '[]',
    );
    this.wishlistIcon = wishlist.includes(this.product._id);
  }

  addToCart() {
    this.addProductToCart.emit(this.product._id);
  }

  toggleWishlist(event: MouseEvent) {
    event.stopPropagation();
    event.preventDefault();
    const willAdd = !this.wishlistIcon;
    this.wishlistIcon = willAdd;

    if (willAdd) {
      this.wishlistService.addToWishlist(this.product._id).subscribe({
        next: (res: WishlistProduct) => {
          this.updateLocalStorage(this.product._id, true);
          this.toaster.success('Added to wishlist');
          const wishlist: string[] = JSON.parse(
            localStorage.getItem('wishlist') || '[]',
          );
          this.wishlistService.wishlistCounter.next(wishlist.length);
        },
        error: (err) => {
          console.error('Add to wishlist failed', err);
          this.wishlistIcon = false;
          this.toaster.error('Failed to add to wishlist');
        },
      });
    } else {
      this.wishlistService
        .deleteProductFromWishlist(this.product._id)
        .subscribe({
          next: () => {
            this.updateLocalStorage(this.product._id, false);
            this.toaster.info('Removed from wishlist');
            const wishlist: string[] = JSON.parse(
              localStorage.getItem('wishlist') || '[]',
            );
            this.wishlistService.wishlistCounter.next(wishlist.length);
          },
          error: (err) => {
            console.error('Remove from wishlist failed', err);
            this.wishlistIcon = true;
            this.toaster.error('Failed to remove from wishlist');
          },
        });
    }
  }

  private updateLocalStorage(productId: string, add: boolean) {
    let wishlist: string[] = JSON.parse(
      localStorage.getItem('wishlist') || '[]',
    );
    if (add) {
      if (!wishlist.includes(productId)) {
        wishlist.push(productId);
      }
    } else {
      wishlist = wishlist.filter((id) => id !== productId);
    }
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }
}
