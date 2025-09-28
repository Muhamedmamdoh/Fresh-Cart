import { Routes } from '@angular/router';
import { UserLayoutComponent } from '../../layouts/user-layout/user-layout.component';
import { PRODUCT_ROUTES } from './products/product.routes';
import { BRAND_ROUTES } from './brands/brand.routes';
import { CATEGORY_ROUTES } from './categories/category.routes';
import { CART_ROUTES } from './cart/cart.routes';
import { ORDERS_ROUTES } from './orders/orders.routes';
import { HOME_ROUTES } from './home/home.routes';
import { WISHLIST_ROUTES } from './wishlist/wishlist.routes';

export const USERS_ROUTES: Routes = [
  {
    path: '',
    component: UserLayoutComponent,
    children: [
      ...HOME_ROUTES,
      ...PRODUCT_ROUTES,
      ...CART_ROUTES,
      ...BRAND_ROUTES,
      ...CATEGORY_ROUTES,
      ...ORDERS_ROUTES,
      ...WISHLIST_ROUTES,
    ],
  },
];
