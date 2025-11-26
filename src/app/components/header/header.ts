import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'; // <--- 1. Importe isso

@Component({
  selector: 'app-header',
  standalone: true,
  // 2. Adicione na lista abaixo para o HTML poder usar o routerLink
  imports: [RouterLink], 
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class HeaderComponent {

}