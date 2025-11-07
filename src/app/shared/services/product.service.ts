import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {map, Observable} from 'rxjs';
import {ProductModel} from '../models/product.model';
import {environment} from '../../../environments/environment';
import {ProductListModel} from '../models/product-list/product-list.model';

// Adjust this baseUrl as needed to match your backend
const baseUrl = environment.urlApi;

@Injectable({ providedIn: 'root' })
export class ProductService {
  constructor(private http: HttpClient) {}

  list(pageNumber: number, pageSize: number): Observable<ProductListModel> {
    return this.http.get<ProductListModel>(`${baseUrl}/products?pageNumber=${pageNumber}&pageSize=${pageSize}`);
  }

  getById(id: string): Observable<ProductModel> {
    return this.http.get<ProductModel>(`${baseUrl}/product/${id}`)
      .pipe(map((productModel: any) => productModel?.product));
  }

  create(model: ProductModel): Observable<ProductModel> {
    return this.http.post<ProductModel>(`${baseUrl}/product`, model);
  }

  update(id: string, model: ProductModel): Observable<ProductModel> {
    return this.http.put<ProductModel>(`${baseUrl}/product/${id}`, model);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${baseUrl}/product/${id}`);
  }
}
