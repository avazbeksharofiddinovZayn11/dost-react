import {
  ProductCollection,
  ProductSize,
  ProductStatus,
} from "../enums/product.enum";

export interface Product {
  productRating: number;

  _id: string;

  productStatus: ProductStatus;

  productCollection: ProductCollection;

  productName: string;

  productPrice: number;

  productOldPrice?: number;

  productDiscount?: number;

  productLeftCount: number;

  productSize: ProductSize;

  productVolemu: number;

  productDesc?: string;

  productImages: string[];

  productViews: number;

  createdAt: Date;

  updatedAt: Date;
}

export interface ProductInquiry {
  order: string;

  page: number;

  limit: number;

  productCollection?: ProductCollection;

  search?: string;

  isSale?: boolean;
}