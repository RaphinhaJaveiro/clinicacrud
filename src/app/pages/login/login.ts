import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';
import { ClinicaService } from '../../services/clinica';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class LoginComponent {
  tipoUsuario: 'medicos' | 'pacientes' = 'pacientes'; // Padrão
  email = '';
  senha = '';
  mensagemErro = '';

  constructor(
    private clinicaService: ClinicaService, 
    private router: Router
  ) {}

  atualizarEmail(event: any) { this.email = event.target.value; }
  atualizarSenha(event: any) { this.senha = event.target.value; }

  entrar() {
    this.mensagemErro = '';

    if (!this.email || !this.senha) {
      this.mensagemErro = 'Preencha todos os campos!';
      return;
    }

    this.clinicaService.verificarLogin(this.tipoUsuario, this.email, this.senha)
      .subscribe({
        next: (usuariosEncontrados) => {
          if (usuariosEncontrados.length > 0) {

            localStorage.setItem('usuarioLogado', JSON.stringify(usuariosEncontrados[0]));
            
            alert(`Bem-vindo(a), ${usuariosEncontrados[0].nome}!`);

            if (this.tipoUsuario === 'medicos') {
              this.router.navigate(['/area-medico']);
            } else {
              this.router.navigate(['/minha-saude']);
            }
          } else {
            this.mensagemErro = 'E-mail ou senha incorretos.';
          }
        },
        error: (erro) => {
          console.error(erro);
          this.mensagemErro = 'Erro ao conectar no servidor.';
        }
      });
    }
  }