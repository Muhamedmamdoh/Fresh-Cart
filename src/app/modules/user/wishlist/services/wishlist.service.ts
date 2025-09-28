import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment.development';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class WishlistService {
  constructor(private http: HttpClient) {
    const wishlist: string[] = JSON.parse(
      localStorage.getItem('wishlist') || '[]',
    );
    this.wishlistCounter.next(wishlist.length);
  }
  wishlistCounter: BehaviorSubject<number> = new BehaviorSubject<number>(0);
  addToWishlist(productId: string): Observable<any> {
    return this.http.post(environment.baseUrl + '/wishlist', {
      productId: productId,
    });
  }

  getLoggedUserWishlist(): Observable<any> {
    return this.http.get(environment.baseUrl + `/wishlist`);
  }

  deleteProductFromWishlist(productId: string): Observable<any> {
    return this.http.delete(environment.baseUrl + `/wishlist/${productId}`);
  }
}
