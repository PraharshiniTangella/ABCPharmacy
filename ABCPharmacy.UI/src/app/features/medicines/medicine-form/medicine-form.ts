import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MedicineService } from '../../../core/services/medicine.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-medicine-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, MatFormFieldModule,
  MatInputModule,
  MatButtonModule,
  MatDatepickerModule,
  MatNativeDateModule],
  templateUrl: './medicine-form.html'
})
export class MedicineFormComponent {

  private fb = inject(FormBuilder);
  private service = inject(MedicineService);
  private router = inject(Router);

  form = this.fb.group({
    fullName: ['', Validators.required],
    brand: ['', Validators.required],
    expiryDate: ['', Validators.required],
    quantity: [0, [Validators.required, Validators.min(0)]],
    price: [0, [Validators.required, Validators.min(0)]],
    notes: ['']
  });

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.service.addMedicine(this.form.value).subscribe(() => {
      alert('Medicine added');
      this.router.navigate(['/']);
    });
  }
}