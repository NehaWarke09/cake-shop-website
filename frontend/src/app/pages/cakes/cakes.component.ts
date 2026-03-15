import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { ToastService } from '../../services/toast.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { Product } from '../../models/models';
import { AuthService } from 'src/app/services/auth.service';
import { Router } from '@angular/router';

const CATS = ['All','Chocolate','Fruit','Classic','Citrus','Special','Caramel','Cheesecake'];

@Component({
  selector:'app-cakes', standalone:true,
  imports:[CommonModule,FormsModule,ProductCardComponent],
  templateUrl: './cakes.component.html',
  styleUrl: './cakes.component.css'
})
export class CakesComponent implements OnInit {
  private ps=inject(ProductService); private cs=inject(CartService); private ts=inject(ToastService);
  private auth = inject(AuthService);
private router = inject(Router);
  all:Product[]=[]; filtered=signal<Product[]>([]); loading=true; q=''; cat='All'; cats=CATS;
  ngOnInit(){this.ps.getAll().subscribe({next:l=>{this.all=l;this.filtered.set(l);this.loading=false;},error:()=>this.loading=false});}
  filter(){const qv=this.q.toLowerCase();this.filtered.set(this.all.filter(p=>(!qv||p.name.toLowerCase().includes(qv)||(p.description||'').toLowerCase().includes(qv))&&(this.cat==='All'||p.category===this.cat)));}
  selectCat(c:string){this.cat=c;this.filter();}
  clear(){this.q='';this.cat='All';this.filtered.set(this.all);}
onAdd(p: Product) {
  if (!this.auth.isLoggedIn()) {
    this.ts.show('Please login to add items to your cart 🔑');
    this.router.navigate(['/login']);
    return;
  }

  // If logged in, add to cart
  this.cs.add(p);
  this.ts.show(`${p.name} added! 🎂`);
}}
