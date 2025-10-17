import { Component, ChangeDetectionStrategy, inject, computed, signal } from '@angular/core';
import { CompanyService } from '../../services/company.service';
import { CollaboratorService } from '../../services/collaborator.service';
import { Company } from '../../models/company.model';
import { Collaborator } from '../../models/collaborator.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardComponent {
  private companyService = inject(CompanyService);
  private collaboratorService = inject(CollaboratorService);

  companies = signal<Company[]>([]);
  collaborators = signal<Collaborator[]>([]);

  constructor() {
    this.loadCompanies();
    this.loadCollaborators();
  }

  loadCompanies() {
    this.companyService.getCompanies()
      .subscribe(list => this.companies.set(list));
  }

  loadCollaborators() {
    this.collaboratorService.getCollaborators()
      .subscribe(list => this.collaborators.set(list));
  }

  /** Conteos reactivos usando computed */
  companyCount = computed(() => this.companies().length);
  collaboratorCount = computed(() => this.collaborators().length);
}
