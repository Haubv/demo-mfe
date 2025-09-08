import { Component, OnInit } from '@angular/core';
import { ProductService } from './products.service';

@Component({
  standalone: true,
  selector: 'app-product-list',
  template: `
    <h2>Danh sách sản phẩm</h2>
    <ul>
      <li *ngFor="let p of products">
        {{ p.name }} - {{ p.price }}
      </li>
    </ul>
    <button (click)="addProduct()">Add Product</button>
  `
})
export class ProductListComponent implements OnInit {
  products: any[] = [];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.productService.getAll().subscribe(data => {
      this.products = data;
    });
  }

  addProduct() {
    const newProduct = {
      name: 'Angular Product',
      description: 'Created from Angular FE',
      price: 5000
    };
    this.productService.create(newProduct).subscribe(() => {
      this.productService.getAll().subscribe(data => {
        this.products = data;
      });
    });
  }
}
