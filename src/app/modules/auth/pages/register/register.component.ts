import { Component, inject, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ErrorMessagesComponent } from '../../../../shared/error-messages/error-messages.component';
import { AuthService } from '../../services/auth.service';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-register',
  imports: [
    ReactiveFormsModule,
    ErrorMessagesComponent,
    CommonModule,
    FormsModule,
    RouterModule,
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  authForm!: FormGroup;
  errorMsg: string = '';
  isLoading: boolean = false;

  ngOnInit(): void {
    this.RegisterForm();
  }
  RegisterForm() {
    this.authForm = this.fb.group(
      {
        name: [
          '',
          [
            Validators.required,
            Validators.minLength(3),
            Validators.maxLength(20),
          ],
        ],

        email: ['', [Validators.required, Validators.email]],
        password: [
          '',
          [
            Validators.required,
            Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9]).{6,}$/),
          ],
        ],
        rePassword: ['', [Validators.required]],
      },
      { validators: this.checkRepasswordValidator },
    );
  }
  getValues() {
    if (this.authForm.valid) {
      this.isLoading = true;
      this.authService.register(this.authForm.value).subscribe({
        next: (res) => {
          console.log(' Registered:', res);
          this.errorMsg = '';
          this.isLoading = false;
          if (res.message == 'success') {
            this.router.navigate(['/login']);
          }
        },
        error: (error) => {
          console.error('Register error:', error);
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
