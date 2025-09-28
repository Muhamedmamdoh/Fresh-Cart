import { Component, Input } from '@angular/core';
import { AbstractControl } from '@angular/forms';

@Component({
  selector: 'error-messages',
  imports: [],
  templateUrl: './error-messages.component.html',
  styleUrl: './error-messages.component.scss',
})
export class ErrorMessagesComponent {
  @Input() control?: AbstractControl | null;
}
