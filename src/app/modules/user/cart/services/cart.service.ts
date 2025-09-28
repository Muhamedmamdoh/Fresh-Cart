import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment.development';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  cartCounter: BehaviorSubject<number> = new BehaviorSubject<number>(0);
  constructor(private http: HttpClient) {}

  addProductToCart(productId: string): Observable<any> {
    return this.http.post(environment.baseUrl + '/cart', {
      productId: productId,
    });
  }

  updateCartQuantity(productId: string, count: number): Observable<any> {
    return this.http.put(environment.baseUrl + `/cart/${productId}`, {
      count: count,
    });
  }

  getLoggedUserCart(): Observable<any> {
    return this.http.get(environment.baseUrl + `/cart`);
  }

  deleteProductFromCart(productId: string): Observable<any> {
    return this.http.delete(environment.baseUrl + `/cart/${productId}`);
  }
}
