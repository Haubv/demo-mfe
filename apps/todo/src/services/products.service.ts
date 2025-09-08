import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const API_URL = 'http://localhost:8080/products';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  constructor(private http: HttpClient) {}

  getAll(): Observable<any[]> {
    return this.http.get<any[]>(API_URL);
  }

  getById(id: string): Observable<any> {
    return this.http.get<any>(`${API_URL}/${id}`);
  }

  create(product: any): Observable<any> {
    return this.http.post<any>(API_URL, product);
  }

  update(id: string, product: any): Observable<any> {
    return this.http.put<any>(`${API_URL}/${id}`, product);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${API_URL}/${id}`);
  }
}
