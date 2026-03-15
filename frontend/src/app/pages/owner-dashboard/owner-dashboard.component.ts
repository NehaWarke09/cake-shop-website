import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { OrderService } from '../../services/order.service';
import { ToastService } from '../../services/toast.service';
import { Product, Order } from '../../models/models';

const PH=`data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56'%3E%3Crect fill='%23F7ECE2' width='56' height='56'/%3E%3Ctext x='50%25' y='50%25' font-size='24' text-anchor='middle' dy='.35em'%3E%F0%9F%8E%82%3C/text%3E%3C/svg%3E`;
const CATS=['Chocolate','Fruit','Classic','Citrus','Special','Caramel','Cheesecake'];

@Component({
  selector:'app-owner-dashboard', standalone:true,
  imports:[CommonModule,FormsModule],
  templateUrl: './owner-dashboard.component.html',
  styleUrl: './owner-dashboard.component.css'
})
export class OwnerDashboardComponent implements OnInit {
  private ps=inject(ProductService); 
  private os=inject(OrderService); 
  private ts=inject(ToastService);

  tab:'products'|'orders'='products';
  products:Product[]=[]; 
  orders:Order[]=[]; 
  pLoad=true; oLoad=true;

  showForm=false; 
  editing:Product|null=null;
  
  fLoading=false; 
  fErr=''; fOk=''; 
  imgPrev:string|null=null; 
  imgFile:File|null=null;

  f={name:'',price:0,desc:'',category:'Chocolate'};
  cats=CATS; ph=PH;

  ngOnInit(){this.loadP();this.loadO();}
  loadP(){this.pLoad=true;this.ps.getAll().subscribe({next:l=>{this.products=l;this.pLoad=false;},error:()=>this.pLoad=false});}
  loadO(){this.oLoad=true;this.os.getAll().subscribe({next:l=>{this.orders=l;this.oLoad=false;},error:()=>this.oLoad=false});}

  openForm(p:Product|null){
    this.editing=p;
    this.f=p?{name:p.name,price:p.price,desc:p.description||'',category:p.category}:{name:'',price:0,desc:'',category:'Chocolate'};
    this.imgPrev=p?.image_url||null; this.imgFile=null; this.fErr=''; this.fOk=''; this.showForm=true;
  }
  closeForm(){
    this.showForm=false;
    this.editing=null;
    this.fErr='';
    this.fOk='';
  }
  onFile(e:Event){
    const f=(e.target as HTMLInputElement).files?.[0]; if(!f)return;
    this.imgFile=f; 
    const r=new FileReader(); 
    r.onload=ev=>this.imgPrev=ev.target?.result as string; r.readAsDataURL(f);
  }
  submitForm(){
    if(!this.f.name.trim()){this.fErr='Name is required.';return;}
    if(!this.f.price||this.f.price<=0){this.fErr='Valid price required.';return;}
    this.fLoading=true;this.fErr='';this.fOk='';
    const fd=new FormData();
    fd.append('name',this.f.name.trim());fd.append('price',String(this.f.price));
    fd.append('description',this.f.desc.trim());fd.append('category',this.f.category);
    if(this.imgFile)fd.append('image',this.imgFile);
    if(this.editing){
      fd.append('id',String(this.editing.id));
      this.ps.update(fd).subscribe({next:()=>{this.fOk='✅ Updated!';this.fLoading=false;this.loadP();setTimeout(()=>this.closeForm(),1200);},error:e=>{this.fErr=e.error?.error||'Update failed.';this.fLoading=false;}});
    } else {
      this.ps.add(fd).subscribe({next:()=>{this.fOk='✅ Added!';this.fLoading=false;this.loadP();setTimeout(()=>this.closeForm(),1200);},error:e=>{this.fErr=e.error?.error||'Add failed.';this.fLoading=false;}});
    }
  }
  del(id:number){
    if(!confirm('Delete this product?'))return;
    this.ps.delete(id).subscribe({next:()=>{this.products=this.products.filter(p=>p.id!==id);this.ts.show('Product deleted.');},error:e=>alert(e.error?.error||'Error deleting product')});
  }
  updateStatus(o:Order,e:Event){
    const s=(e.target as HTMLSelectElement).value;
    this.os.updateStatus(o.id,s).subscribe({next:()=>{o.status=s as any;this.ts.show(`Order #${o.id} → ${s}`);},error:e=>alert(e.error?.error||'Error updating status')});
  }
  cnt(s:string){return this.orders.filter(o=>o.status===s).length;}
  onErr(e:Event){(e.target as HTMLImageElement).src=this.ph;}
}
