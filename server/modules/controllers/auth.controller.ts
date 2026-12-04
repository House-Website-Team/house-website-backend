import { UserController } from "./user.controller";
import { userRepo } from "../../database/database";
import jwt from "jsonwebtoken";

export const generateAccessToken = (name: string) => {
  const payload = {
    name,
  };

  return jwt.sign(payload, String(process.env.SECRET_TOKEN), {
    expiresIn: "6h",
  });
};

export class AuthController {
  userController: UserController;

  constructor(userController: UserController = new UserController(userRepo)) {
    this.userController = userController;
  }

  reg = async (name: string, password: string, email: string) => {
    try {
      const user = await this.userController.createUser(name, password, email);
      const token = generateAccessToken(name);

      if (!user) {
        return {
          status: false,
          message: "Пользователь с таким именем уже существует!",
        };
      }

      // console.log("Пользователь успешно зарегистрирован!", user);

      return {
        status: true,
        message: "Пользователь успешно зарегистрирован!",
        token: token,
      };
    } catch (e) {
      // console.error("Произошла ошибка при регистрации пользователя!", e);

      return {
        status: false,
        message: "Произошла ошибка при регистрации пользователя!",
      };
    }
  };

  /* login = async (name: string, password: string) => {
    try {

    } catch (e) {
      console.error("Произошла ошибка при авторизации пользователя!", e);

      return {
        status: false,
        message: "Произошла ошибка при авторизации пользователя!",
      };
    }
  }; */
}
