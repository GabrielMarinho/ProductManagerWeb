import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';
import { ProductService } from '../../../../shared/services/product.service';
import { ProductModel } from '../../../../shared/models/product.model';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDividerModule } from '@angular/material/divider';
import { MatCardModule } from '@angular/material/card';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatTooltipModule,
    MatDividerModule,
    MatCardModule,
    MatPaginatorModule
  ],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {
  products: ProductModel[] = [];
  error?: string;
  displayedColumns: string[] = ['name', 'idCategory', 'unitCost', 'actions'];

  // Pagination state
  pageIndex = 0; // zero-based for UI
  pageSize = 10;
  totalCount = 0;
  pageSizeOptions: number[] = [5, 10, 25, 50];

  constructor(private productService: ProductService, private router: Router) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    const pageNumber = this.pageIndex + 1; // backend expects 1-based
    this.productService.list(pageNumber, this.pageSize).subscribe({
      next: (data) => {
        this.products = data.products;
        // Fallback to current page count if API doesn't send totalCount
        this.totalCount = data.total ?? (this.pageIndex * this.pageSize + this.products.length);
      },
      error: (err) => {
        this.error = 'Failed to load products';
        console.error(err);
      }
    });
  }

  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.load();
  }

  confirmDelete(p: ProductModel) {
    Swal.fire({
      title: 'Delete product?',
      text: `Are you sure you want to delete "${p.name}"?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it',
      cancelButtonText: 'Cancel'
    }).then(result => {
      if (result.isConfirmed) {
        this.productService.delete(p.identifier).subscribe({
          next: () => {
            Swal.fire('Deleted!', 'Product has been deleted.', 'success');
            this.products = this.products.filter(x => x.identifier !== p.identifier);
            // Optionally reload to refresh total/page if needed
            this.load();
          },
          error: (err) => {
            console.error(err);
            Swal.fire('Error', 'Failed to delete product.', 'error');
          }
        });
      }
    });
  }
}
