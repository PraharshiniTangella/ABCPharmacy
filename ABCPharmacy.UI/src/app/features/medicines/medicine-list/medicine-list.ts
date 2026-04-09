import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MedicineService } from '../../../core/services/medicine.service';
import { Router } from '@angular/router';

import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-medicine-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatCardModule,
    MatChipsModule
  ],
  templateUrl: './medicine-list.html',
  styleUrls: ['./medicine-list.css']
})
export class MedicineListComponent implements OnInit {

  private service = inject(MedicineService);
  private router = inject(Router);

  medicines = this.service.medicines;

  displayedColumns: string[] = [
    'fullName',
    'expiryDate',
    'quantity',
    'price',
    'brand',
    'status'
  ];

  ngOnInit() {
    this.service.loadMedicines();
  }

  goToAdd() {
    this.router.navigate(['/add']);
  }

  // 🔥 Row coloring logic
  getRowClass(med: any) {
    if (med.isExpiringSoon && med.isLowStock) return 'critical';
    if (med.isExpiringSoon) return 'expiring';
    if (med.isLowStock) return 'low-stock';
    return '';
  }
}