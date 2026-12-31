import { Component } from '@angular/core';
import { Producto } from './producto';
import { TarjetaProductoComponent } from './tarjeta-producto.component';

@Component({
  selector: 'app-lista-productos',
  imports: [TarjetaProductoComponent],
  templateUrl: './lista-productos.component.html',
})
export class ListaProductosComponent {
  productos: Producto[] = [
    { id: 1, nombre: 'Laptop Lenovo IdeaPad 3', precio: 550, stock: 3 },
    { id: 2, nombre: 'Laptop HP Pavilion 15', precio: 720, stock: 6 },
    { id: 3, nombre: 'Laptop Dell Inspiron 14', precio: 680, stock: 1 },
    { id: 4, nombre: 'Laptop Acer Aspire 5', precio: 610, stock: 7 },
    { id: 5, nombre: 'Laptop ASUS VivoBook 15', precio: 640, stock: 5 },
    { id: 6, nombre: 'Mini PC Intel NUC', precio: 390, stock: 3 },
    { id: 7, nombre: 'PC de escritorio Dell OptiPlex', precio: 580, stock: 9 },
    { id: 8, nombre: 'PC de escritorio HP ProDesk', precio: 560, stock: 0 },
  ];

  comprar(id: number): void {
    this.productos = this.productos.map(producto =>
      producto.id === id && producto.stock > 0
        ? { ...producto, stock: producto.stock - 1 }
        : producto
    );
  }
}
