import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AuthService } from './auth.service';
import { Product } from '../models/models';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private API = environment.apiUrl;
  constructor(private http: HttpClient, private auth: AuthService) {}
  private ah() { return new HttpHeaders({Authorization:`Bearer ${this.auth.getToken()}`}); }

  getAll()     { return this.http.get<Product[]>(`${this.API}/get_products.php`); }
  getById(id:number) { return this.http.get<Product>(`${this.API}/get_products.php?id=${id}`); }
  add(fd:FormData)   { return this.http.post<any>(`${this.API}/add_product.php`,fd,{headers:this.ah()}); }
  update(fd:FormData){ return this.http.post<any>(`${this.API}/update_product.php`,fd,{headers:this.ah()}); }
  delete(id:number)  { return this.http.post<any>(`${this.API}/delete_product.php`,{id},{headers:this.ah()}); }
}
