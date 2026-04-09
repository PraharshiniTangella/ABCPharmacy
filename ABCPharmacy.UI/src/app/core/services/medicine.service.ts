import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Medicine } from '../../models/medicine.model';

@Injectable({ providedIn: 'root' })
export class MedicineService {

  private apiUrl = 'https://localhost:7050/api/medicines';

  medicines = signal<Medicine[]>([]);

  constructor(private http: HttpClient) {}

  loadMedicines() {
    this.http.get<Medicine[]>(this.apiUrl)
      .subscribe(data => {
      console.log('API DATA:', data); 
      this.medicines.set(data);
    });
  }

  addMedicine(med: any) {
    return this.http.post(this.apiUrl, med);
  }
}