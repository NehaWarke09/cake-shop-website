import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { ToastService } from '../../services/toast.service';
import { AuthService } from '../../services/auth.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { Product } from '../../models/models';

@Component({
  selector: 'app-home', standalone: true,
  imports: [CommonModule, RouterLink, ProductCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  private ps = inject(ProductService);
  private cs = inject(CartService);
  private ts = inject(ToastService);
  auth = inject(AuthService);
  private router = inject(Router);

  list:Product[] = []; 
  loading=true;

  features=[
    {icon:'🥚',title:'Farm Fresh Eggs',desc:'Free-range eggs from local farms'},
    {icon:'🌾',title:'Premium Flour',desc:'Stone-ground artisan flour'},
    {icon:'🧈',title:'Real Butter',desc:'Authentic European-style butter'},
    {icon:'🎨',title:'Custom Designs',desc:'Bespoke decorations for every occasion'},
  ];
  ngOnInit(){
    this.ps.getAll().subscribe({next:l=>{this.list=l.slice(0,4);this.loading=false;},error:()=>this.loading=false});
  }
  onAdd(p: Product) {
    if (!this.auth.isLoggedIn()) {
      // Show a message and redirect
      this.ts.show('You need to login first! 🔑');
      this.router.navigate(['/login']);
      return;
    }

    // Add to cart if logged in
    this.cs.add(p);
    this.ts.show(`${p.name} added to cart! 🎂`);
  }
}
