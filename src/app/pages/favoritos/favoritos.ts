import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardDestinoComponent } from '../../components/card-destino/card-destino';
import { FavoritosService } from '../../services/favoritos.service';

@Component({
  selector: 'app-favoritos',
  standalone: true,
  imports: [CommonModule, CardDestinoComponent],
  templateUrl: './favoritos.html',
  styleUrls: ['./favoritos.css']  // 🔥 TEM QUE SER ASSIM
})
export class FavoritosComponent {

  constructor(public favService: FavoritosService) {}

  remover(destino: any) {
    this.favService.remover(destino);
  }
}