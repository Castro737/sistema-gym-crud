import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../services/producto.service';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './productos.html'
})
export class Productos implements OnInit {

  productos: any[] = [];

  nuevoProducto = {
    idProducto: 0,
    nombre: '',
    marca: '',
    precio: 0,
    stock: 0
  };

totalStock() {
  return this.productos.reduce((acc, p) => acc + p.stock, 0);
}

  filtro: string = '';

  editando = false;

  constructor(private productoService: ProductoService) {}

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos() {
    this.productoService.getProductos()
      .subscribe((data: any[]) => {
        this.productos = data;
      });
  }

  guardar() {

    if (this.editando) {
      this.productoService.actualizarProducto(
        this.nuevoProducto.idProducto,
        this.nuevoProducto
      ).subscribe(() => {
        this.cancelar();
        this.cargarProductos();
      });

    } else {
      this.productoService.crearProducto(this.nuevoProducto)
        .subscribe(() => {
          this.cargarProductos();
          this.cancelar();
        });
    }
  }

  editar(producto: any) {
    this.nuevoProducto = { ...producto };
    this.editando = true;
  }

  cancelar() {
    this.nuevoProducto = {
      idProducto: 0,
      nombre: '',
      marca: '',
      precio: 0,
      stock: 0
    };
    this.editando = false;
  }

  eliminar(id: number) {

    if(confirm("¿Estas seguro de eliminar este producto?")){
       
      this.productoService.eliminarProducto(id)
        .subscribe(() => {
           this.productos = this.productos.filter(p => p.idProducto !== id);
          });
    }
  }

  productosFiltrados() {
    return this.productos.filter(p =>
    p.nombre.toLowerCase().includes(this.filtro.toLowerCase())
    );
  }
}