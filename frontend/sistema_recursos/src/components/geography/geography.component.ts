import { Component, ChangeDetectionStrategy, signal, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GeoService } from '../../services/geo.service';

type ActiveTab = 'countries' | 'departments' | 'municipalities';

@Component({
  selector: 'app-geography',
  standalone: true,
  templateUrl: './geography.component.html',
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GeographyComponent implements OnInit {
  geoService = inject(GeoService);
  activeTab = signal<ActiveTab>('countries');

  countries = this.geoService.countries;
  departments = this.geoService.departments;
  municipalities = this.geoService.municipalities;

  // ✅ Cargar los datos dinámicamente desde la API al iniciar el componente
  ngOnInit(): void {
    this.geoService.loadCountries();
    this.geoService.loadDepartments();
    this.geoService.loadMunicipalities();
  }

  selectTab(tab: ActiveTab) {
    this.activeTab.set(tab);
  }

  getCountryName(countryId: number): string {
    return this.countries().find(c => c.id === countryId)?.name ?? 'N/A';
  }

  getDepartmentName(departmentId: number): string {
    return this.departments().find(d => d.id === departmentId)?.name ?? 'N/A';
  }
}
