import { Member } from "./member";
import { Product } from "./product";
import { Order } from "./order";

export interface AppRootState {
  ordersPage: OrderPageState;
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

export interface OrderPageState {
  ShippingPage: Order[];
  PaymentPage: Order[];
  ReviewPage: Order[];
  Confirmation: Order[];
}

