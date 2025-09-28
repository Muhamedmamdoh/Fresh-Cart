import { Component, inject, OnInit } from '@angular/core';
import { WishlistDetailsComponent } from '../../components/wishlist-details/wishlist-details.component';
import { WishlistService } from '../../services/wishlist.service';
import { ToastrService } from 'ngx-toastr';
import { WishlistResponse } from '../../models/wishlist';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../../../cart/services/cart.service';

@Component({
  selector: 'app-wishlist',
  imports: [WishlistDetailsComponent, CommonModule, RouterModule],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.scss',
})
export class WishlistComponent implements OnInit {
  isLoaded: boolean = false;
  wishlistDetails: WishlistResponse = {} as WishlistResponse;

  private readonly wishlistService = inject(WishlistService);
  private readonly cartService = inject(CartService);
  private readonly toaster = inject(ToastrService);

  ngOnInit(): void {
    this.loadWishlistItems();
  }

  loadWishlistItems() {
    this.wishlistService.getLoggedUserWishlist().subscribe({
      next: (res: WishlistResponse) => {
        this.wishlistDetails = res;
        this.isLoaded = true;
        const ids = res.data.map((p) => p._id);
        localStorage.setItem('wishlist', JSON.stringify(ids));
        console.log(res);
      },
      error: (error) => {
        this.isLoaded = true;
      },
    });
  }

  removeFromWishlist(productId: string) {
    this.wishlistService.deleteProductFromWishlist(productId).subscribe({
      next: (res: WishlistResponse) => {
        this.toaster.success('Product removed from wishlist!');
        this.updateLocalStorage(productId, false);

        this.wishlistDetails.data = this.wishlistDetails.data.filter(
          (p) => p._id !== productId,
        );

        this.wishlistDetails.count = this.wishlistDetails.data.length;
        this.wishlistService.wishlistCounter.next(this.wishlistDetails.count);
      },
      error: (error) => {},
    });
  }

  addProductToCart(id: string) {
    this.cartService.addProductToCart(id).subscribe({
      next: (res) => {
        if (res.status == 'success') {
          this.cartService.cartCounter.next(res.numOfCartItems);

          this.toaster.success(res.message, '', {
            progressBar: true,
          });
        }
      },
    });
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
