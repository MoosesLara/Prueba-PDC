import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CollaboratorService } from '../../services/collaborator.service';
import { CompanyService } from '../../services/company.service';
import { Collaborator } from '../../models/collaborator.model';
import { Company } from '../../models/company.model';

@Component({
  selector: 'app-collaborators',
  templateUrl: './collaborators.component.html',
  imports: [CommonModule, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CollaboratorsComponent {
  private fb = inject(FormBuilder);
  private collaboratorService = inject(CollaboratorService);
  private companyService = inject(CompanyService);

  // Señales
  collaborators = signal<Collaborator[]>([]);
  companies = signal<Company[]>([]);

  showModal = signal(false);
  isEditMode = signal(false);
  collaboratorToEdit = signal<Collaborator | null>(null);
  
  collaboratorForm = this.fb.group({
    fullName: ['', Validators.required],
    age: [null as number | null, Validators.required],
    phone: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    companyIds: [[] as number[], Validators.required]
  });

  constructor() {
    this.loadCollaborators();
    this.loadCompanies();
  }

  /** Cargar colaboradores desde API */
 loadCollaborators() {
  this.collaboratorService.getCollaborators().subscribe({
    next: (list) => {
      console.log('Datos del backend:', list);
      this.collaborators.set(list);
    },
    error: (err) => {
      console.error('Error al cargar colaboradores:', err);
    }
  });
}


  /** Cargar empresas desde API */
  loadCompanies() {
    this.companyService.getCompanies().subscribe({
      next: (list) => {
        this.companies.set(list);
      },
      error: (err) => {
        console.error('Error al cargar empresas:', err);
      }
    });
  }

  /** Modal - Abrir para agregar */
  openAddModal() {
    this.isEditMode.set(false);
    this.collaboratorForm.reset({ companyIds: [] });
    this.showModal.set(true);
  }

  /** Modal - Abrir para editar */
  openEditModal(collaborator: Collaborator) {
    this.isEditMode.set(true);
    this.collaboratorToEdit.set(collaborator);
    
    this.collaboratorForm.patchValue({
      fullName: collaborator.nombreCompleto || '',
      age: collaborator.edad || null,
      phone: collaborator.telefono || '',
      email: collaborator.correoElectronico || '',
      companyIds: Array.isArray(collaborator.companyIds) ? collaborator.companyIds : []
    });
    
    this.showModal.set(true);
  }

  /** Modal - Cerrar */
  closeModal() {
    this.showModal.set(false);
    this.collaboratorToEdit.set(null);
    this.collaboratorForm.reset({ companyIds: [] });
  }

  /** Guardar colaborador */
  saveCollaborator() {
    if (this.collaboratorForm.invalid) {
      console.warn('Formulario inválido:', this.collaboratorForm.errors);
      return;
    }

    const formValue = this.collaboratorForm.value;
    const collaboratorData = {
      nombreCompleto: formValue.fullName?.trim() || '',
      edad: Number(formValue.age) || 0,
      telefono: formValue.phone?.trim() || '',
      correoElectronico: formValue.email?.trim() || '',
      companyIds: Array.isArray(formValue.companyIds) ? formValue.companyIds : []
    };

    console.log('Guardando colaborador:', collaboratorData);

    if (this.isEditMode()) {
      const id = this.collaboratorToEdit()?.id;
      if (!id) {
        console.error('No hay ID para editar');
        return;
      }

      this.collaboratorService.updateCollaborator(id, { id, ...collaboratorData }).subscribe({
        next: () => {
          console.log('Colaborador actualizado');
          this.loadCollaborators();
          this.closeModal();
        },
        error: (err) => {
          console.error('Error al actualizar:', err);
        }
      });
    } else {
      this.collaboratorService.createCollaborator(collaboratorData).subscribe({
        next: () => {
          console.log('Colaborador creado');
          this.loadCollaborators();
          this.closeModal();
        },
        error: (err) => {
          console.error('Error al crear:', err);
        }
      });
    }
  }

  /** Eliminar colaborador */
  deleteCollaborator(id: number) {
    if (confirm('¿Estás seguro de que deseas eliminar este colaborador?')) {
      this.collaboratorService.deleteCollaborator(id).subscribe({
        next: () => {
          console.log('Colaborador eliminado');
          this.loadCollaborators();
        },
        error: (err) => {
          console.error('Error al eliminar:', err);
        }
      });
    }
  }

  /** Obtener nombres de empresas */
  getCompanyNames(collaborator: Collaborator | null): string {
    if (!collaborator) {
      return 'N/A';
    }

    const companyIds = collaborator.companyIds;
    
    if (!Array.isArray(companyIds) || companyIds.length === 0) {
      return 'N/A';
    }

    const names = companyIds
      .map(id => this.companies().find(c => c.id === id)?.nombreComercial)
      .filter(name => name !== undefined)
      .join(', ');

    return names || 'N/A';
  }
}