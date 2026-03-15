import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { ToastService } from '../../services/toast.service';
import { Product } from '../../models/models';
import { AuthService } from 'src/app/services/auth.service';

const PH=`data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='420'%3E%3Crect fill='%23F7ECE2' width='400' height='420'/%3E%3Ctext x='50%25' y='50%25' font-size='80' text-anchor='middle' dy='.35em'%3E%F0%9F%8E%82%3C/text%3E%3C/svg%3E`;

@Component({
  selector:'app-cake-detail', standalone:true,
  imports:[CommonModule,RouterLink],
  templateUrl: './cake-detail.component.html',
  styleUrl: './cake-detail.component.css'
})
export class CakeDetailComponent implements OnInit {
  private route=inject(ActivatedRoute); 
  private ps=inject(ProductService);
  private cs=inject(CartService); 
  private ts=inject(ToastService);
  private auth = inject(AuthService);
  private router = inject(Router);

  p:Product|null=null; 
  loading=true; 
  error=''; 
  qty=1; 
  added=false; 
  ph=PH;

  ngOnInit(){
    const id=Number(this.route.snapshot.paramMap.get('id'));
    this.ps.getById(id).subscribe({next:p=>{this.p=p;this.loading=false;},error:()=>{this.error='Product not found.';this.loading=false;}});
  }
  // addCart(){if(!this.p)return;this.cs.add(this.p,this.qty);this.ts.show(`${this.p.name} ×${this.qty} added! 🎂`);this.added=true;setTimeout(()=>this.added=false,2600);}
  onErr(e:Event){(e.target as HTMLImageElement).src=this.ph;}

  // Increment quantity
  increment() {
    this.qty++;
  }

  // Decrement quantity (minimum 1)
  decrement() {
    if (this.qty > 1) this.qty--;
  }

  addCart() {
  if (!this.p) return;

  // Check if user is logged in
  if (!this.auth.isLoggedIn()) {
    this.ts.show('Please login to add items to your cart 🔑');
    this.router.navigate(['/login']);
    return;
  }

  // If logged in, add to cart
  this.cs.add(this.p, this.qty);
  this.ts.show(`${this.p.name} ×${this.qty} added! 🎂`);
  this.added = true;
  setTimeout(() => this.added = false, 2600);
}
}
