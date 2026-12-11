import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PedidoRoutingModule } from './pedido-routing.module';
import { ListaPedidoComponent } from './componets/lista-pedido/lista-pedido.component';
import { NuevoPedidoComponent } from './componets/nuevo-pedido/nuevo-pedido.component';

@NgModule({
  declarations: [
    ListaPedidoComponent,
    NuevoPedidoComponent
  ],
  imports: [
    CommonModule,
    PedidoRoutingModule
  ]
})
export class PedidoModule { }