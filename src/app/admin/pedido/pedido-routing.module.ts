import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ListaPedidoComponent } from './componets/lista-pedido/lista-pedido.component';
import { NuevoPedidoComponent } from './componets/nuevo-pedido/nuevo-pedido.component';

const routes: Routes = [
  { path: 'lista', component: ListaPedidoComponent },
  { path: 'nuevo', component: NuevoPedidoComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PedidoRoutingModule { }