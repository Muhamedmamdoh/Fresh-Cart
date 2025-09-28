import { Component, inject } from '@angular/core';
import { ErrorMessagesComponent } from '../../../../../shared/error-messages/error-messages.component';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { OrdersService } from '../../services/orders.service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-address',
  imports: [
    ReactiveFormsModule,
    ErrorMessagesComponent,
    CommonModule,
    FormsModule,
    RouterModule,
  ],
  templateUrl: './address.component.html',
  styleUrl: './address.component.scss',
})
export class AddressComponent {
  private readonly orderService = inject(OrdersService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);
  private readonly activatedRoute = inject(ActivatedRoute);

  addressForm!: FormGroup;
  errorMsg: string = '';
  isLoading: boolean = false;
  cartId: string = '';

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((res) => {
      this.cartId = res.get('id')!;
    });
    this.AddressForm();
  }
  AddressForm() {
    this.addressForm = this.fb.group({
      city: ['', [Validators.required]],
      phone: ['', [Validators.required]],
      details: ['', [Validators.required]],
    });
  }
  getValues() {
    if (this.addressForm.valid) {
      this.isLoading = true;
      this.orderService
        .createOrder(this.cartId, this.addressForm.value)
        .subscribe({
          next: (res) => {
            this.isLoading = false;
            if (res.status == 'success') {
              open(res.session.url, '_self');
            }
          },
        });
    } else {
      this.addressForm.markAllAsTouched();
    }
  }
}
