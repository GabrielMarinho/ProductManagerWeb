import {ProductModel} from '../product.model';

export interface ProductListModel {
  products: ProductModel[];
  total?: number;
}
