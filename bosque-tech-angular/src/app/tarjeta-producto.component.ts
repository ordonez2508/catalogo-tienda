import { CurrencyPipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Producto } from './producto';

@Component({
  selector: 'app-tarjeta-producto',
  imports: [CurrencyPipe],
  templateUrl: './tarjeta-producto.component.html',
})
export class TarjetaProductoComponent {
  @Input({ required: true }) producto!: Producto;
  @Output() readonly compra = new EventEmitter<number>();
}
