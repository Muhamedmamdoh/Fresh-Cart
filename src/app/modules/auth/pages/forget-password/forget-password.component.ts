import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  Validators,
  ReactiveFormsModule,
  FormsModule,
} from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { ErrorMessagesComponent } from '../../../../shared/error-messages/error-messages.component';
import { RouterLink, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-forget-password',
  imports: [
    ReactiveFormsModule,
    ErrorMessagesComponent,
    RouterLink,
    CommonModule,
    FormsModule,
    RouterModule,
  ],
  templateUrl: './forget-password.component.html',
  styleUrl: './forget-password.component.scss',
})
export class ForgetPasswordComponent {
  isLoading = false;
  errorMsg = '';

  private readonly fb = inject(FormBuilder);
  constructor(private authService: AuthService) {}

  forgetForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
  });

  onSubmit() {
    if (this.forgetForm.invalid) return;

    this.isLoading = true;
    this.errorMsg = '';

    this.authService.forgetPassword(this.forgetForm.value).subscribe({
      next: () => {
        this.isLoading = false;
        alert('Check your email for reset link');
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMsg = err.error?.message || 'Something went wrong';
      },
    });
  }
}
