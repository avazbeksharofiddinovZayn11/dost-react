import {
  ProductCollection,
  ProductSize,
  ProductStatus,
} from "../enums/product.enum";

export interface Product {
  _id: string;
  productStatus: ProductStatus;
  productCollection: ProductCollection;
  productName: string;
  productPrice: number;
  productOldPrice: number | null;
  productDiscount: number;
  isSale: boolean;
  productLeftCount: number;
  productSize: ProductSize;
  productVolume: number | null;
  productDesc: string;
  productImages: string[];
  productViews: number;
  productRating?: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProductInquiry {
  order: string;

  page: number;

  limit: number;

  productCollection?: ProductCollection;

  search?: string;

  isSale?: boolean;
}