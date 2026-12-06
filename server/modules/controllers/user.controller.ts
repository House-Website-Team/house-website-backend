import bcrypt from "bcryptjs";

import { userRepo } from "../../database/database";
import { Users } from "../../database/entitites/user.entity";
import { Repository } from "typeorm";

export class UserController {
  repo: Repository<Users>;

  constructor(repo: Repository<Users>) {
    this.repo = repo;
  }

  getUserParam = async (userId: number) => {
    try {
      const users = await this.repo.findBy({ id: userId });

      if (users.length == 0) {
        return {
          status: false,
          message: "Такой пользователь не найден!",
        };
      }

      const userInfo = users[0];

      return {
        status: true,
        user: userInfo,
      };
    } catch (e) {
      // console.error(
      //   "Произошла ошибка при получении конкретного пользователя",
      //   e,
      // );

      return {
        status: false,
        message: "Произошла ошибка при получении конкретного пользователя",
        error: e,
      };
    }
  };

  getUserQuery = async (userId: number) => {
    try {
      const users = await this.repo.findBy({ id: userId });

      if (users.length == 0) {
        return {
          status: false,
          message: "Такой пользователь не найден!",
        };
      }

      const userInfo = users[0];

      return {
        status: true,
        user: userInfo,
      };
    } catch (e) {
      // console.error(
      //   "Произошла ошибка при получении конкретного пользователя",
      //   e,
      // );

      return {
        status: false,
        message: "Произошла ошибка при получении конкретного пользователя",
        error: e,
      };
    }
  };

  getUsers = async () => {
    try {
      const usersInfo = await this.repo.find({
        select: { name: true, email: true },
      });

      if (usersInfo.length == 0) {
        return {
          status: false,
          message: "Пользователей в базе данных не найдено!",
        };
      }

      return {
        status: true,
        users: usersInfo,
      };
    } catch (e) {
      // console.error("Произошла ошибка при получении всех пользователей", e);

      return {
        status: false,
        message: "Произошла ошибка при получении всех пользователей",
        error: e,
      };
    }
  };

  createUser = async (name: string, password: string, email: string) => {
    try {
      const hashPassword = await bcrypt.hash(
        password,
        Number(process.env.PASSWORD_SALT),
      );
      const user = new Users();

      user.name = name;
      user.password = String(hashPassword);
      user.email = email;

      await this.repo.save(user);

      return {
        status: true,
        message: "Пользователь успешно добавлен!",
      };
    } catch (e) {
      // console.error("Произошла ошибка создания пользователя!", e);

      return {
        status: false,
        message: "Произошла ошибка при получении всех пользователей",
        error: e,
      };
    }
  };

  deleteUserParam = async (userId: number) => {
    try {
      const userInfo = await this.repo.findBy({ id: userId });

      if (userInfo.length == 0) {
        return {
          status: false,
          message: "Такой пользователь не найден!",
        };
      }

      await this.repo.delete({ id: userId });

      return {
        status: true,
        message: "Пользователь успешно удален!",
      };
    } catch (e) {
      // console.error("Произошла ошибка при удалении пользователя!", e);

      return {
        status: false,
        message: "Произошла ошибка при удалении пользователя!",
        error: e,
      };
    }
  };

  deleteUserQuery = async (userId: number) => {
    try {
      const userInfo = await this.repo.findBy({ id: userId });

      if (userInfo.length == 0) {
        return {
          status: false,
          message: "Такой пользователь не найден!",
        };
      }

      await this.repo.delete({ id: userId });

      return {
        status: true,
        message: "Пользователь успешно удален!",
      };
    } catch (e) {
      // console.error("Произошла ошибка при удалении пользователя!", e);

      return {
        status: false,
        message: "Произошла ошибка при удалении пользователя!",
        error: e,
      };
    }
  };

  patchUser = async (userId: number, whatPatch: string, value: string) => {
    try {
      const userInfo = await this.repo.findBy({ id: userId });
      const hashPassword: string = await bcrypt.hash(
        value,
        Number(process.env.PASSWORD_SALT),
      );

      if (userInfo.length == 0) {
        return {
          status: false,
          message: "Такой пользователь не найден!",
        };
      }

      await this.repo.update(
        { id: userId },
        { [whatPatch]: whatPatch == "password" ? hashPassword : value },
      );

      return {
        status: true,
        message: `Поле ${whatPatch} в id ${userId} успешно измененно!`,
      };
    } catch (e) {
      // console.error(
      //   "Произошла ошибка при изменении параметра пользователя!",
      //   e,
      // );

      return {
        status: false,
        message: "Произошла ошибка при изменении параметра пользователя!",
        error: e,
      };
    }
  };
}
