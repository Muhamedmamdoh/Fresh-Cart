import { Component, inject } from '@angular/core';
import {
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
  ReactiveFormsModule,
  FormsModule,
} from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { ErrorMessagesComponent } from '../../../../shared/error-messages/error-messages.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule,
    ErrorMessagesComponent,
    RouterLink,
    CommonModule,
    FormsModule,
    RouterModule,
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  errorMsg: string = '';
  isLoading: boolean = false;
  authForm = new FormGroup(
    {
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [
        Validators.required,
        Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9]).{6,}$/),
      ]),
    },
    { validators: this.checkRepasswordValidator },
  );

  getValues() {
    if (this.authForm.valid) {
      this.isLoading = true;
      this.authService.login(this.authForm.value).subscribe({
        next: (res) => {
          console.log(' Login:', res);
          this.errorMsg = '';
          this.isLoading = false;
          if (res.message == 'success') {
            this.authService.setToken(res.token);
            this.router.navigate(['/products']);
          }
        },
        error: (error) => {
          console.error('Login error:', error);
          this.isLoading = false;

          if (error.error?.errors) {
            this.errorMsg = Object.values(error.error.errors).join(', ');
          } else if (error.error?.message) {
            this.errorMsg = error.error.message;
          } else {
            this.errorMsg = 'Something went wrong. Please try again later.';
          }
        },
      });
    } else {
      this.authForm.markAllAsTouched();
    }
  }

  checkRepasswordValidator(control: AbstractControl) {
    const password = control.get('password');
    const rePassword = control.get('rePassword');

    if (password && rePassword) {
      if (password.value !== rePassword.value) {
        rePassword.setErrors({ mismatch: true });
      } else {
        if (rePassword.hasError('mismatch')) {
          rePassword.setErrors(null);
        }
      }
    }
    return null;
  }
}
