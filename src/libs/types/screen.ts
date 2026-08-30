import { Member } from "./member";
import { Product } from "./product";

/** REACT APP STATE **/

export interface AppRootState {
  homePage: HomePageState;
}

/** HOME PAGE **/

export interface HomePageState {
  featuredStyles: Product[];
  shopByCategory: Product[];
  setCollection: Product[];
  saleProduct: Product[];

}

/** PRODUCT PAGE **/

/** ORDER PAGE **/

