import {CategoryModel} from './category.model';

export interface ProductModel {
  identifier: string;
  name: string;
  idCategory: string; // category identifier
  unitCost: number;

  category: CategoryModel;
}
