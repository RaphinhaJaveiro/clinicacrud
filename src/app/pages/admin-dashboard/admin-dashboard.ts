import { Component } from '@angular/core';
// 1. OBRIGATÓRIO: Importar o módulo comum
import { CommonModule } from '@angular/common'; 
import { ClinicaService } from '../../services/clinica';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  // 2. Adicione na lista abaixo
  imports: [CommonModule, RouterLink], 
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.scss'
})


export class AdminDashboardComponent {
  pacientes: any[] = [];

  constructor(private service: ClinicaService) {
    this.buscarPacientes();
  }

  buscarPacientes() {
    this.service.getPacientes().subscribe(dados => {
      this.pacientes = dados;
    });
  }

  excluirPaciente(id: string) {
    if(confirm('Tem certeza que deseja excluir este paciente?')) {
      // Chama o service para deletar
      this.service.excluirPaciente(id).subscribe(() => {
        // Depois que deletar, atualiza a lista na tela
        this.buscarPacientes();
      });
    }
  }
  
}