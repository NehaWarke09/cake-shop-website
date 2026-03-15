import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OrderService } from '../../services/order.service';
import { AuthService } from '../../services/auth.service';
import { Order } from '../../models/models';

@Component({
  selector:'app-buyer-dashboard', standalone:true,
  imports:[CommonModule,RouterLink],
  templateUrl: './buyer-dashboard.component.html',
  styleUrl: './buyer-dashboard.component.css'
})
export class BuyerDashboardComponent implements OnInit {
  private os=inject(OrderService); 
  auth=inject(AuthService);
  orders:Order[]=[]; 
  loading=true;
  
  statCards=[
    {icon:'📦',label:'Total Orders',val:()=>this.orders.length},
    {icon:'⏳',label:'Pending',val:()=>this.orders.filter(o=>o.status==='Pending').length},
    {icon:'👨‍🍳',label:'Preparing',val:()=>this.orders.filter(o=>o.status==='Preparing').length},
    {icon:'✅',label:'Delivered',val:()=>this.orders.filter(o=>o.status==='Delivered').length},
  ];
  ngOnInit(){this.os.getAll().subscribe({next:l=>{this.orders=l;this.loading=false;},error:()=>this.loading=false});}
}
