import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Country, Department, Municipality } from '../models/geo.model';
import { environment } from '../../src/enviroments/enviroments'; // 👈 ajusta la ruta según tu estructura

@Injectable({ providedIn: 'root' })
export class GeoService {
  countries = signal<Country[]>([]);
  departments = signal<Department[]>([]);
  municipalities = signal<Municipality[]>([]);

  private readonly API_URL = environment.apiUrl; // 👈 usa tu variable global de entorno

  constructor(private http: HttpClient) {}

  // ✅ Cargar países desde tu API
  loadCountries(): void {
    this.http.get<Country[]>(`${this.API_URL}/countries`).subscribe({
      next: (data) => this.countries.set(data),
      error: (err) => console.error('Error al obtener países:', err),
    });
  }

  // ✅ Cargar departamentos desde tu API
  loadDepartments(): void {
    this.http.get<Department[]>(`${this.API_URL}/departments`).subscribe({
      next: (data) => this.departments.set(data),
      error: (err) => console.error('Error al obtener departamentos:', err),
    });
  }

  // ✅ Cargar municipios desde tu API
  loadMunicipalities(): void {
    this.http.get<Municipality[]>(`${this.API_URL}/municipalities`).subscribe({
      next: (data) => this.municipalities.set(data),
      error: (err) => console.error('Error al obtener municipios:', err),
    });
  }
}
