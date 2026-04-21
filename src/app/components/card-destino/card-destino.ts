import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-card-destino',
  standalone: true,
  templateUrl: './card-destino.html',
  styleUrl: './card-destino.css'
})
export class CardDestinoComponent {

  @Input() destino: any;

  @Output() favoritar = new EventEmitter<any>();
  @Output() remover = new EventEmitter<any>();

  add() {
    this.favoritar.emit(this.destino);
  }

  remove() {
    this.remover.emit(this.destino);
  }

  imagemErro(event: any) {
  console.log('Erro ao carregar imagem');
}
}