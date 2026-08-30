import { createSelector } from "reselect";
import { AppRootState,  } from "../../../libs/types/screen";
import HomePage from ".";

const selectHomePage = (state: AppRootState) => state.homePage;
export const retrievefeaturedStyles = createSelector(
  selectHomePage,
  (HomePage) => HomePage.featuredStyles
);

export const retrieveshopByCategory = createSelector(
  selectHomePage,
  (HomePage) => HomePage.shopByCategory
);

export const retrievesetCollection = createSelector(
  selectHomePage,
  (HomePage) => HomePage.setCollection
);

export const retrievesaleProduct = createSelector(
  selectHomePage,
  (HomePage) => HomePage.saleProduct
);
