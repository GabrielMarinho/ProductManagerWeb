import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CategoryModel } from '../models/category.model';
import {environment} from '../../../environments/environment';
import {CategoryListModel} from '../models/category-list/category-list.model';

const baseUrl = environment.urlApi;

@Injectable({ providedIn: 'root' })
export class CategoryService {
  constructor(private http: HttpClient) {}

  list(): Observable<CategoryListModel> {
    return this.http.get<CategoryListModel>(`${baseUrl}/categories`);
  }
}
