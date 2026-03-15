import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';
import { ToastService } from '../../services/toast.service';
import { FormsModule } from '@angular/forms';

const PH=`data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Crect fill='%23F7ECE2' width='80' height='80'/%3E%3Ctext x='50%25' y='50%25' font-size='32' text-anchor='middle' dy='.35em'%3E%F0%9F%8E%82%3C/text%3E%3C/svg%3E`;

@Component({
  selector:'app-cart', standalone:true,
  imports:[CommonModule,RouterLink, FormsModule],
 templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {
  cart=inject(CartService); 
  private os=inject(OrderService);
  private router=inject(Router); 
  private ts=inject(ToastService);

  placing=false; 
  err=''; 
  ok=''; 
  ph=PH;

  showSpecialInput = false;
  specialInstructions = '';

  placeOrder(){
  if(!this.showSpecialInput){ 
    this.showSpecialInput = true; // first click: show textarea
    return; 
  }

  this.placing = true;
  this.err = '';
  this.ok = '';

  const payload = {
    items: this.cart.items().map(i => ({ product_id: i.product.id, quantity: i.quantity })),
    special_instructions: this.specialInstructions // add this line
  };

  this.os.place(payload).subscribe({
    next: () => {
      this.cart.clear();
      this.ok = '🎉 Order placed!';
      this.ts.show('Order placed! 🎂');
      this.placing = false;
      this.showSpecialInput = false;
      this.specialInstructions = '';
      setTimeout(() => this.router.navigate(['/orders']), 1800);
    },
    error: e => {
      this.err = e.error?.error || 'Failed to place order.';
      this.placing = false;
    }
  });
}
  // placeOrder(){
  //   this.placing=true;
  //   this.err='';
  //   this.ok='';
  //   const items=this.cart.items().map(i=>({product_id:i.product.id,quantity:i.quantity}));
  //   this.os.place(items).subscribe({
  //     next:()=>{this.cart.clear();this.ok='🎉 Order placed!';this.ts.show('Order placed! 🎂');this.placing=false;setTimeout(()=>this.router.navigate(['/orders']),1800);},
  //     error:e=>{this.err=e.error?.error||'Failed to place order.';this.placing=false;}
  //   });
  // }
  onErr(e:Event){(e.target as HTMLImageElement).src=this.ph;}
}
