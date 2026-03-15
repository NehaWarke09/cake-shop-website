import { Injectable, signal, computed } from '@angular/core';
import { Product, CartItem } from '../models/models';

@Injectable({ providedIn: 'root' })
export class CartService {
  private _items = signal<CartItem[]>(this.load());
  items  = this._items.asReadonly();
  count  = computed(() => this._items().reduce((s,i)=>s+i.quantity,0));
  total  = computed(() => this._items().reduce((s,i)=>s+i.product.price*i.quantity,0));

  private load(): CartItem[] {
    try { const d=localStorage.getItem('cs_cart'); return d?JSON.parse(d):[]; } catch{return [];}
  }
  private save() { localStorage.setItem('cs_cart',JSON.stringify(this._items())); }

  add(product: Product, qty=1) {
    const cur=this._items(), idx=cur.findIndex(i=>i.product.id===product.id);
    if(idx>=0){ const u=[...cur]; u[idx]={...u[idx],quantity:u[idx].quantity+qty}; this._items.set(u); }
    else this._items.set([...cur,{product,quantity:qty}]);
    this.save();
  }
  updateQty(id:number, qty:number) {
    if(qty<=0){this.remove(id);return;}
    this._items.set(this._items().map(i=>i.product.id===id?{...i,quantity:qty}:i));
    this.save();
  }
  remove(id:number) { this._items.set(this._items().filter(i=>i.product.id!==id)); this.save(); }
  clear() { this._items.set([]); localStorage.removeItem('cs_cart'); }
}
