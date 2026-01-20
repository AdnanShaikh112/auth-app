import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private url = "https://localhost:7205/api/products";
  
  constructor(private http: HttpClient) {}

  get() {
    return this.http.get<any[]>(this.url);
  }

  getById(id: number) {
    return this.http.get<any>(`${this.url}/${id}`);
  }

  create(data: FormData) {
    return this.http.post(this.url, data);
  }

  update(id: number, data: FormData) {
    return this.http.put(`${this.url}/${id}`, data);
  }

  delete(id: number) {
    return this.http.delete(`${this.url}/${id}`);
  }

}
