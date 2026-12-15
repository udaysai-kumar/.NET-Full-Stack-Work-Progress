import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductsType } from '../../types/ProductsType';
import { productData } from '../../models/ProductModel';

@Component({
  selector: 'app-products',
  imports: [RouterLink],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class ProductsComponent {
  activatedRoute = inject(ActivatedRoute);
  products: ProductsType[] = productData;
  paramsId: number | null = null;
  productDetails: ProductsType | undefined;

  constructor() {
    this.activatedRoute.params.subscribe((params) => {
      if (params['id']) {
        this.paramsId = Number(params['id']);
        this.productDetails = productData.find(
          (item) => item.id === this.paramsId
        );
      } else {
        this.paramsId = null;
        this.productDetails = undefined;
      }
    });
  }
}