import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './components/home/home';
import { ListarVoos } from './components/voos/listar-voos/listar-voos';
import { CadastrarVoo } from './components/voos/cadastrar-voo/cadastrar-voo';

const routes: Routes = [
  {path:'', component:Home},
  {path:'voos', component:ListarVoos},
  {path:'voos/cadastrar', component:CadastrarVoo}  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
