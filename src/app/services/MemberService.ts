import axios from "axios";
import { serverApi } from "../../libs/config";
import { LoginInput, Member, MemberInput } from "../../libs/types/member";

class MemberService {
  private readonly path: string;

  constructor() {
    this.path = serverApi;
  }

  public async signup(input: MemberInput): Promise<Member> {
    try {
      const url = this.path + "/member/signup";

      const result = await axios.post(url, input, {
        withCredentials: true,
      });

      return result.data.member;
    } catch (err) {
      console.log("Error, signup", err);
      throw err;
    }
  }

  public async login(input: LoginInput): Promise<Member> {
    try {
      const url = this.path + "/member/login";

      const result = await axios.post(url, input, {
        withCredentials: true,
      });

      return result.data.member;
    } catch (err) {
      console.log("Error, login", err);
      throw err;
    }
  }

  public async logout(): Promise<void> {
    try {
      const url = this.path + "/member/logout";

      await axios.post(
        url,
        {},
        {
          withCredentials: true,
        },
      );

      localStorage.removeItem("memberData");
    } catch (err) {
      console.log("Error, logout", err);
      throw err;
    }
  }
}

export default MemberService;