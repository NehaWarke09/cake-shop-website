import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../../models/models';

const PH = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='280'%3E%3Crect fill='%23F7ECE2' width='400' height='280'/%3E%3Ctext x='50%25' y='50%25' font-size='64' text-anchor='middle' dy='.35em'%3E%F0%9F%8E%82%3C/text%3E%3C/svg%3E`;

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css'
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Output() add = new EventEmitter<Product>();
  ph = PH;
  onErr(e:Event){(e.target as HTMLImageElement).src=this.ph;}
}
