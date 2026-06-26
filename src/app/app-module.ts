import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Header } from './template/header/header';
import { Footer } from './template/footer/footer';
import { Home } from './components/home/home';
import { ListarVoos } from './components/voos/listar-voos/listar-voos';
import { CadastrarVoo } from './components/voos/cadastrar-voo/cadastrar-voo';

@NgModule({
  declarations: [
    App,
    Header,
    Footer,
    Home,
    ListarVoos,
    CadastrarVoo
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
