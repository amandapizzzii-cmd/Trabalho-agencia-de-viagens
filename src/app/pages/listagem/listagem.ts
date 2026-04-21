import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardDestinoComponent } from '../../components/card-destino/card-destino';
import { FavoritosService } from '../../services/favoritos.service';

@Component({
  selector: 'app-listagem',
  standalone: true,
  imports: [CommonModule, CardDestinoComponent],
  templateUrl: './listagem.html',
  styleUrls: ['./listagem.css']
})
export class ListagemComponent {

  constructor(private favService: FavoritosService) {}

  destinos = [
    {
      destino: 'Paris - França',
      duracao: '7 dias',
      preco: 'R$ 20.000',
      tipo: 'Romântico',
      imagem: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34'
    },
    {
      destino: 'Rio de Janeiro -RJ',
      duracao: '5 dias',
      preco: 'R$ 6.000',
      tipo: 'Praia',
      imagem: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
   {
  destino: 'Gramado - RS',
  duracao: '5 dias',
  preco: 'R$ 5.200',
  tipo: 'Romântico',
  imagem: 'https://blog.rentcars.com/wp-content/uploads/2020/08/gramado-pontos-turisticos-min-1.jpg'
},
 {
  destino: 'Fortaleza - CE',
  duracao: '4 dias',
  preco: 'R$ 4.500',
  tipo: 'Praia',
  imagem: 'https://www.viajenaviagem.com/wp-content/uploads/2015/07/15-praias-em-fortaleza-e-arredores-1920x1080-1.jpg.webp'
},
 {
  destino: 'Curitiba - PR',
  duracao: '2 dias',
  preco: 'R$ 1.200',
  tipo: 'Passeio',
  imagem: 'https://guia-static.gazetadopovo.com.br/materias/repositorio/1514554258.jpeg'
},
 {
  destino: 'Recife - PE',
  duracao: '3 dias',
  preco: 'R$ 4.200',
  tipo: 'Passeio',
  imagem: 'https://media.staticontent.com/media/pictures/7c099ab2-7f78-4322-b3ce-64f5d4d6f30f'
}
  ];

  adicionar(destino: any) {
    this.favService.adicionar(destino);
  }

  remover(destino: any) {
    this.favService.remover(destino);
  }
}