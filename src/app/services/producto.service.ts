import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {

  private apiUrl = 'https://localhost:7175/api/Productos';

  constructor(private http: HttpClient) {}

  getProductos() {
    return this.http.get<any[]>(this.apiUrl);
  }

  eliminarProducto(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  crearProducto(producto: any){
    return this.http.post(this.apiUrl, producto);
  }

  actualizarProducto(id: number, producto: any) {
    return this.http.put(`${this.apiUrl}/${id}`, producto);
   }
}