import { Component, OnInit } from '@angular/core'; // Adicionei OnInit
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router'; // Adicionei ActivatedRoute
import { ClinicaService } from '../../services/clinica';
import { CommonModule } from '@angular/common'; // Importante para mudar o título

@Component({
  selector: 'app-cadastro-paciente',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './cadastro-paciente.html',
  styleUrl: './cadastro-paciente.scss'
})
export class CadastroPacienteComponent implements OnInit {
  paciente: any = {
    nome: '',
    cpf: '',
    email: '',
    senha: '123'
  };

  modoEdicao = false; // Variável para controlar se é novo ou edição

  constructor(
    private service: ClinicaService, 
    private router: Router,
    private route: ActivatedRoute // Serve para ler a URL
  ) {}

  ngOnInit() {
    // Verifica se tem um ID na URL (ex: /editar-paciente/1)
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      // Se tem ID, estamos EDITANDO
      this.modoEdicao = true;
      this.service.getPacientePorId(id).subscribe(dados => {
        this.paciente = dados; // Preenche o formulário sozinho!
      });
    }
  }

  salvar() {
    if (this.modoEdicao) {
      // Se for edição, chama o PUT
      this.service.atualizarPaciente(this.paciente).subscribe(() => {
        alert('Dados atualizados com sucesso!');
        this.router.navigate(['/area-medico']);
      });
    } else {
      // Se for novo, chama o POST (lógica antiga)
      // Gera um ID aleatório simples se não tiver (o json-server costuma gerar string)
      if(!this.paciente.id) {
         this.paciente.id = Math.floor(Math.random() * 1000).toString();
      }
      
      this.service.cadastrarPaciente(this.paciente).subscribe(() => {
        alert('Paciente cadastrado com sucesso!');
        this.router.navigate(['/area-medico']);
      });
    }
  }

  cancelar() {
    this.router.navigate(['/area-medico']);
  }
}