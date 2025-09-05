import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Item } from "./itemlista";

@Component({
  selector: 'app-lista-compras',
  imports: [FormsModule, CommonModule],
  templateUrl: './lista-compras.html',
  styleUrls: ['./lista-compras.scss'],
  standalone: true,
})
export class ListaCompras {
  nomeItem: string = "";
  lista: Item[]= [];

  adicionarLista(){
  let novoItem = new Item();
  novoItem.nome = this.nomeItem;
  novoItem.id = this.lista.length +1;

  this.lista.push(novoItem); 
  this.nomeItem = "";
  }

  riscarItem(itemLista: Item){
    itemLista.comprado = !itemLista.comprado;
  }

  limparLista(){
    this.lista = [];
  }
}
