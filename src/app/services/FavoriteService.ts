import axios from "axios";
import { serverApi } from "../../libs/config";

class FavoriteService {
  private readonly path: string;

  constructor() {
    this.path = serverApi;
  }

  public async addFavorite(
    productId: string
  ): Promise<any> {
    try {
      const result = await axios.post(
        `${this.path}/favorite/add`,
        {
          productId,
        },
        {
          withCredentials: true,
        }
      );

      return result.data.result;
    } catch (err) {
      console.log("Error, addFavorite:", err);
      throw err;
    }
  }

  public async removeFavorite(
    productId: string
  ): Promise<any> {
    try {
      const result = await axios.delete(
        `${this.path}/favorite/remove/${productId}`,
        {
          withCredentials: true,
        }
      );

      return result.data.result;
    } catch (err) {
      console.log("Error, removeFavorite:", err);
      throw err;
    }
  }

  public async checkFavorite(
    productId: string
  ): Promise<boolean> {
    try {
      const result = await axios.get(
        `${this.path}/favorite/check/${productId}`,
        {
          withCredentials: true,
        }
      );

      return result.data.result;
    } catch (err) {
      console.log("Error, checkFavorite:", err);
      throw err;
    }
  }

  public async getFavorites(): Promise<any[]> {
    try {
      const result = await axios.get(
        `${this.path}/favorite`,
        {
          withCredentials: true,
        }
      );

      return result.data.result;
    } catch (err) {
      console.log("Error, getFavorites:", err);
      throw err;
    }
  }
}

export default FavoriteService;