

class AuthService {
  static TOKEN_KEY = "accessToken";

  static setToken( token ) {
    console.log("token=======");
    sessionStorage.setItem(this.TOKEN_KEY, token);
  }
}

export default AuthService;
