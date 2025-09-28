import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-cart-details',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './cart-details.component.html',
  styleUrl: './cart-details.component.scss',
})
export class CartDetailsComponent {
  @Input() products: any = {} as any;

  @Output() removeItem = new EventEmitter<string>();
  @Output() changeQunatity = new EventEmitter<{ id: string; count: number }>();
  onRemoveItem() {
    this.removeItem.emit(this.products.product._id);
  }

  onChangeQuantity(count: number) {
    this.changeQunatity.emit({ id: this.products.product.id, count });
  }
}
