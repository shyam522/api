import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Service } from '../sellerservice/service';
import { product } from '../data-type';
import { Router } from "@angular/router";
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product',
  imports: [FormsModule, CommonModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product implements OnInit {
  prodctlist: product[] = [];
  showModal = false;
  editMode = false;
  formMessage: string = '';
  isError = false;
  formData: Partial<product> = {};

  service = inject(Service);
  route = inject(Router);
  cd = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.show();
  }

  show() {
    this.service.showProduct().subscribe({
      next: (res) => {
        this.prodctlist = res;
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load students', err);
      }
    });
  }

  openModal() {
    this.editMode = false;
    this.formData = {};
    this.formMessage = '';
    this.isError = false;
    this.showModal = true;
  }

  openEditModal(student: product) {
    this.editMode = true;
    this.formData = { ...student };
    this.formMessage = '';
    this.isError = false;
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.formData = {};
    this.formMessage = '';
    this.isError = false;
    this.cd.detectChanges();
  }

  submitModal(data: product) {
    this.formMessage = '';
    this.isError = false;

    if (this.editMode && this.formData._id) {
      // UPDATE existing student
      data._id = this.formData._id;
      this.service.update(data).subscribe({
        next: () => {
          this.show();
          this.closeModal();
        },
        error: (err) => {
          this.formMessage = err?.error?.message || 'Error: Could not update student';
          this.isError = true;
          this.cd.detectChanges();
        }
      });
    } else {
      // ADD new student
      this.service.Product(data).subscribe({
        next: (result) => {
          if (result.ok) {
            this.show();
            this.closeModal();
          } else {
            this.formMessage = 'Error: Could not add student';
            this.isError = true;
            this.cd.detectChanges();
          }
        },
        error: (err) => {
          this.formMessage = err?.error?.message || 'Error: Could not add student';
          this.isError = true;
          this.cd.detectChanges();
        }
      });
    }
  }

  delete(_id: string) {
    this.service.deletes(_id).subscribe({
      next: () => {
        this.show();
      },
      error: (err) => {
        console.error('Failed to delete student', err);
      }
    });
  }
}
