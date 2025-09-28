import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from '../../../auth/services/auth.service';
import { environment } from '../../../../../environments/environment.development';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class OrdersService {
  constructor(
    private http: HttpClient,
    private authService: AuthService,
  ) {}
  createOrder(
    cartId: string,
    shippingAddress: { details: string; phone: string; city: string },
  ): Observable<any> {
    const returnUrl = '?url=http://localhost:4200';

    return this.http.post(
      environment.baseUrl + '/orders/checkout-session/' + cartId + returnUrl,
      {
        shippingAddress,
      },
      {
        headers: {
          token: this.authService.getToken()!,
        },
      },
    );
  }
}
