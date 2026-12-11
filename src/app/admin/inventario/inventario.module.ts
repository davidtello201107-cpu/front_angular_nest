import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { InventarioComponent } from './inventario.component';
import { ProductoComponent } from './components/producto/producto.component';
import { CategoriaComponent } from './components/categoria/categoria.component';

@NgModule({
  declarations: [
    InventarioComponent,
    ProductoComponent,
    CategoriaComponent
  ],
  imports: [
    CommonModule
  ],
  exports: [
    InventarioComponent
  ]
})
export class InventarioModule { }