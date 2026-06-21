import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { IProduct } from '../../../_models/iproduct';
import { ICategory } from '../../../_models/icategory';

import { ProductService } from '../../../services/product';

@Component({
  selector: 'app-productlist',
  imports: [FormsModule],
  templateUrl: './productlist.html',
  styleUrl: './productlist.css',
})
export class Productlist {
  productService = inject(ProductService);
  productName = '';

  products: IProduct[] = [];
  categories: ICategory[] = [];

  totalOrderPice = 0;
  selectedCatId = 0;

  classes = 'text-center bg-danger';

  constructor() {
    this.products = this.productService.getAllProducts();

    this.categories = this.productService.getAllCategories();
  }

  buy(price: number, quantity: string) {
    this.totalOrderPice += price * +quantity;
  }
}
