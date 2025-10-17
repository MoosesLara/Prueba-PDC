import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Collaborator } from '../models/collaborator.model';
import { environment } from '../../src/enviroments/enviroments';

@Injectable({ providedIn: 'root' })
export class CollaboratorService {
  private apiUrl = `${environment.apiUrl}/employees`;

  constructor(private http: HttpClient) {}

  /** 🔹 Obtener todos los colaboradores */
  getCollaborators(): Observable<Collaborator[]> {
    return this.http.get<Collaborator[]>(this.apiUrl);
  }
  
  /** 🔹 Obtener colaborador por id */
  getCollaborator(id: number): Observable<Collaborator> {
    return this.http.get<Collaborator>(`${this.apiUrl}/${id}`);
  }

  /** 🔹 Crear un colaborador */
  createCollaborator(collaborator: Omit<Collaborator, 'id'>): Observable<Collaborator> {
    return this.http.post<Collaborator>(this.apiUrl, collaborator);
  }

  /** 🔹 Actualizar un colaborador */
  updateCollaborator(id: number, collaborator: Collaborator): Observable<Collaborator> {
    return this.http.put<Collaborator>(`${this.apiUrl}/${id}`, collaborator);
  }

  /** 🔹 Eliminar un colaborador */
  deleteCollaborator(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
