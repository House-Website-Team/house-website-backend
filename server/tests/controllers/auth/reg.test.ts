import assert from "node:assert";

import { AuthController } from "../../../modules/controllers/auth.controller";
import { UserController } from "../../../modules/controllers/user.controller";
import { userRepo } from "../../../database/database";
import { generateAccessToken } from "../../../modules/controllers/auth.controller";

describe("Тесты AuthController", () => {
  const userController = new UserController(userRepo);
  const authController = new AuthController(userController);

  it("Тест reg", async () => {
    const result = await authController.reg("Anton", "123123", "test@mail.ru");

    // expect(result).toBe({
    //   status: true,
    //   message: "Пользователь успешно зарегистрирован!",
    //   token: generateAccessToken("Anton"),
    // });
    assert.deepEqual(result, {
      status: true,
      message: "Пользователь успешно зарегистрирован!",
      token: generateAccessToken("Anton"),
    });
  });
});
