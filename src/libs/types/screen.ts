import { Member } from "./member";
import { Product } from "./product";

export interface AppRootState {
  homePage: HomePageState;
  productsPage: ProductsPageState;
}

export interface HomePageState {
  featuredStyles: Product[];
  shopByCategory: Product[];
  setCollection: Product[];
  saleProduct: Product[];
}

export interface ProductsPageState {
  zaynshop: Member | null;
  chosenProduct: Product | null;
  products: Product[];
}

