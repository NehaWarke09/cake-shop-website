import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AuthService } from './auth.service';
import { Order } from '../models/models';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private API = environment.apiUrl;
  constructor(private http: HttpClient, private auth: AuthService) {}
  private ah() { return new HttpHeaders({Authorization:`Bearer ${this.auth.getToken()}`}); }

  // place(items:{product_id:number;quantity:number}[]) {
  //   return this.http.post<any>(`${this.API}/place_order.php`,{items},{headers:this.ah()});
  // }

  place(payload: { items: { product_id:number; quantity:number }[], special_instructions?: string }) {
  return this.http.post<any>(
    `${this.API}/place_order.php`,
    payload, // now payload can include special_instructions
    { headers: this.ah() }
  );
}
  getAll() { return this.http.get<Order[]>(`${this.API}/get_orders.php`,{headers:this.ah()}); }
  updateStatus(id:number, status:string) {
    return this.http.post<any>(`${this.API}/update_order_status.php`,{id,status},{headers:this.ah()});
  }
}
