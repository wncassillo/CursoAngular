import { Component } from '@angular/core';
import { FlexLayoutModule } from '@angular/flex-layout';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { Cliente } from '../cadastro/cliente';
import { ClienteService } from '../clienteService';

@Component({
  selector: 'app-consulta',
  imports: [MatInputModule, 
  MatCardModule,
  FlexLayoutModule,
  MatIconModule,
  FormsModule,
  MatTableModule,
  MatButtonModule,
],
  templateUrl: './consulta.html',
  styleUrl: './consulta.scss'
})
export class Consulta {
  
  listaClientes: Cliente[] = [];

  constructor(private service: ClienteService){

  }

  ngOnInit(){
    this.listaClientes = this.service.pesquisarClientes("");
  }

}
