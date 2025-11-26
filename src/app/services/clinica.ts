import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ClinicaService {
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  getMedicos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/medicos`);
  }

  getPacientes(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/pacientes`);
  }
  verificarLogin(tipo: 'medicos' | 'pacientes', email: string, senha: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/${tipo}?email=${email}&senha=${senha}`);
  }
  cadastrarPaciente(paciente: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/pacientes`, paciente);
  }
  excluirPaciente(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/pacientes/${id}`);
  }
  getPacientePorId(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/pacientes/${id}`);
  }
  atualizarPaciente(paciente: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/pacientes/${paciente.id}`, paciente);
  }
}
