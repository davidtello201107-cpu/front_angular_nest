import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing.module';
import { PerfilComponent } from './componets/perfil/perfil.component';
import { ClienteComponent } from './componets/cliente/cliente.component';
import { InventarioModule } from './inventario/inventario.module';

@NgModule({
  declarations: [
    PerfilComponent,
    ClienteComponent
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    InventarioModule
  ]
})
export class AdminModule { }