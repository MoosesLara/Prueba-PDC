export interface Country {
  id: number;
  name: string;
}

export interface Department {
  id: number;
  name: string;
  countryId: number;
}

export interface Municipality {
  id: number;
  name: string;
  departmentId: number;
}
