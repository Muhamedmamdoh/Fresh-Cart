import { Component, inject, Input, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { CartService } from '../../../modules/user/cart/services/cart.service';
import { WishlistService } from '../../../modules/user/wishlist/services/wishlist.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-navbar',
  imports: [
    RouterLink,
    RouterLinkActive,
    CommonModule,
    FormsModule,
    RouterModule,
  ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent implements OnInit {
  cartNumber: number = 0;
  wishlistNumber: number = 0;
  private readonly router = inject(Router);
  private readonly cartService = inject(CartService);
  private readonly wishlistService = inject(WishlistService);

  isMobileHidden: boolean = false;
  @Input() navType: string = '';

  ngOnInit(): void {
    this.cartService.cartCounter.subscribe({
      next: (res) => {
        this.cartNumber = res;
      },
    });

    this.cartService.getLoggedUserCart().subscribe({
      next: (res) => {
        this.cartNumber = res.numOfCartItems;
      },
    });

    this.wishlistService.wishlistCounter.subscribe({
      next: (res) => {
        this.wishlistNumber = res;
      },
    });
    this.wishlistService.getLoggedUserWishlist().subscribe({
      next: (res: any) => {
        this.wishlistNumber = res.count;
        this.wishlistService.wishlistCounter.next(res.count);
      },
    });
  }

  toggleMobile() {
    this.isMobileHidden = !this.isMobileHidden;
  }
  logout() {
    if (typeof localStorage != 'undefined') {
      this.router.navigate(['/login']);

      localStorage.clear();
    }
  }
}
