import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CompanyService } from '../../services/company.service';
import { GeoService } from '../../services/geo.service';
import { Company } from '../../models/company.model';

@Component({
  selector: 'app-companies',
  templateUrl: './companies.component.html',
  imports: [CommonModule, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompaniesComponent {
  private fb = inject(FormBuilder);
  private companyService = inject(CompanyService);
  private geoService = inject(GeoService);

  companies = signal<Company[]>([]);
  countries = this.geoService.countries;

  showModal = signal(false);
  isEditMode = signal(false);
  companyToEdit = signal<Company | null>(null);

  filteredDepartments = signal<any[]>([]);
  filteredMunicipalities = signal<any[]>([]);

  companyForm = this.fb.group({
    nombreLegal: ['', Validators.required],
    nombreComercial: ['', Validators.required],
    nit: ['', Validators.required],
    telefono: ['', Validators.required],
    correoElectronico: ['', [Validators.required, Validators.email]],
    countryId: [null as number | null, Validators.required],
    departmentId: [null as number | null, Validators.required],
    municipalityId: [null as number | null, Validators.required],
  });

  constructor() {
    this.loadCompanies(); // Cargar empresas desde API

    // Filtrar departamentos según país
    this.companyForm.get('countryId')?.valueChanges.subscribe(countryId => {
      const departments = this.geoService.departments().filter(d => d.countryId === Number(countryId));
      this.filteredDepartments.set(departments);
      this.companyForm.get('departmentId')?.reset();
      this.companyForm.get('municipalityId')?.reset();
    });

    // Filtrar municipios según departamento
    this.companyForm.get('departmentId')?.valueChanges.subscribe(departmentId => {
      const municipalities = this.geoService.municipalities().filter(m => m.departmentId === Number(departmentId));
      this.filteredMunicipalities.set(municipalities);
      this.companyForm.get('municipalityId')?.reset();
    });
  }

  /* Cargar empresas desde API */
  loadCompanies() {
    console.log('📡 Iniciando carga de empresas...');
    this.companyService.getCompanies().subscribe({
      next: (list) => {
        console.log('Empresas cargadas correctamente:', list);
        this.companies.set(list);
      },
      error: (err) => {
        console.error('Error al cargar empresas:', err);
      }
    });
  }

  openAddModal() {
    this.isEditMode.set(false);
    this.companyForm.reset();
    this.showModal.set(true);
  }

  openEditModal(company: Company) {
    this.isEditMode.set(true);
    this.companyToEdit.set(company);

    // Trigger dropdowns updates
    this.companyForm.patchValue({ countryId: company.countryId });
    this.companyForm.patchValue({ departmentId: company.departmentId });

    // Patch remaining fields
    this.companyForm.patchValue({
      nombreLegal: company.nombreLegal,
      nombreComercial: company.nombreComercial,
      nit: company.nit,
      telefono: company.telefono,
      correoElectronico: company.correoElectronico,
      municipalityId: company.municipalityId
    });

    this.showModal.set(true);
  }

  closeModal() {
    this.showModal.set(false);
    this.companyToEdit.set(null);
  }

  /* Guardar empresa (crear o actualizar) */
  saveCompany() {
    if (this.companyForm.invalid) return;

    const formValue = this.companyForm.value;
    const companyData = {
      nombreLegal: formValue.nombreLegal!,
      nombreComercial: formValue.nombreComercial!,
      nit: formValue.nit!,
      telefono: formValue.telefono!,
      correoElectronico: formValue.correoElectronico!,
      countryId: Number(formValue.countryId!),
      departmentId: Number(formValue.departmentId!),
      municipalityId: Number(formValue.municipalityId!)
    };

    if (this.isEditMode()) {
      const id = this.companyToEdit()!.id;
      this.companyService.updateCompany(id, { ...companyData, id })
        .subscribe(() => this.loadCompanies()); // recarga lista
    } else {
      this.companyService.createCompany(companyData)
        .subscribe(() => this.loadCompanies()); // recarga lista
    }

    this.closeModal();
  }

  /* Eliminar empresa */
  deleteCompany(id: number) {
    if (confirm('Are you sure you want to delete this company?')) {
      this.companyService.deleteCompany(id)
        .subscribe(() => this.loadCompanies()); // recarga lista
    }
  }

  /* Obtener nombre de país/departamento/municipio */
  getGeoName(type: 'country' | 'department' | 'municipality', id: number): string {
    if(type === 'country') return this.geoService.countries().find(c => c.id === id)?.name ?? 'N/A';
    if(type === 'department') return this.geoService.departments().find(d => d.id === id)?.name ?? 'N/A';
    if(type === 'municipality') return this.geoService.municipalities().find(m => m.id === id)?.name ?? 'N/A';
    return 'N/A';
  }
}
