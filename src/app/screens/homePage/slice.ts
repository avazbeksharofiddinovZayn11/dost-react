import { createSlice } from "@reduxjs/toolkit";
import { HomePageState } from "../../../libs/types/screen";

const initialState: HomePageState = {
  featuredStyles: [],
  shopByCategory: [],
  setCollection: [],
  saleProduct: [],
};

const homePageSlice = createSlice({
  name: "homePage",
  initialState,
  reducers: {
    setfeaturedStyles: (state, action) => {
      state.featuredStyles = action.payload;
    },
    setshopByCategory: (state, action) => {
      state.shopByCategory = action.payload;
    },
    setsetCollection: (state, action) => {
      state.setCollection = action.payload;
    },
      setsaleProduct: (state, action) => {
      state.saleProduct = action.payload;
    },
  },
});

export const {setfeaturedStyles, setshopByCategory, setsetCollection, setsaleProduct} = homePageSlice.actions;

const HomePageReducer =  homePageSlice.reducer;
export default HomePageReducer