import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FavoritosService {

  destinos: any[] = [];

  adicionar(destino: any) {
    if (!this.destinos.includes(destino)) {
      this.destinos.push(destino);
    }
  }

  remover(destino: any) {
    this.destinos = this.destinos.filter(d => d !== destino);
  }

  listar() {
    return this.destinos;
  }
}