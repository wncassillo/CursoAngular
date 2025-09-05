import { Component, signal } from '@angular/core';
import { ListaCompras } from "./lista-compras/lista-compras";
//Com o modelo novo do Angular os módulos não tem mais o nome component, então basta colocar dessa forma, mas se preferir pode colocar o ".ts"

//Arquitetura Nova do Angular, o app.ts substituiu o app.components.ts  
@Component({
  selector: 'app-root',
  imports: [ ListaCompras],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('conceitos-basicos');
}
