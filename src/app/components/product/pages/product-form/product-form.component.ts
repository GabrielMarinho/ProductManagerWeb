import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductService } from '../../../../shared/services/product.service';
import { CategoryService } from '../../../../shared/services/category.service';
import { CategoryModel } from '../../../../shared/models/category.model';
import { ProductModel } from '../../../../shared/models/product.model';

// Angular Material
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatProgressBarModule } from '@angular/material/progress-bar';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    MatToolbarModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatProgressBarModule
  ],
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {
  form!: FormGroup;
  categories: CategoryModel[] = [];
  saving = false;
  error?: string;
  id?: string | null;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private categoryService: CategoryService
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(100)]],
      idCategory: ['', Validators.required],
      unitCost: [0, [Validators.required, Validators.min(0)]]
    });

    this.loadCategories();

    this.id = this.route.snapshot.paramMap.get('id');
    if (this.id) {
      this.productService.getById(this.id).subscribe({
        next: (p) => {
          this.form.patchValue({
            name: p.name,
            idCategory: p.idCategory,
            unitCost: p.unitCost
          });
        },
        error: (err) => {
          console.error(err);
          this.error = 'Failed to load product';
        }
      });
    }
  }

  loadCategories() {
    this.categoryService.list().subscribe({
      next: (c) => this.categories = c.categories,
      error: (err) => { console.error(err); this.error = 'Failed to load categories'; }
    });
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving = true;
    const model: ProductModel = {
      identifier: this.id ?? '', // backend may ignore for create
      ...this.form.value
    } as ProductModel;

    const req$ = this.id
      ? this.productService.update(this.id!, model)
      : this.productService.create(model);

    req$.subscribe({
      next: (saved) => {
        this.saving = false;
        this.router.navigate(['/products']);
      },
      error: (err) => {
        console.error(err);
        this.saving = false;
        this.error = 'Failed to save product';
      }
    });
  }
}
