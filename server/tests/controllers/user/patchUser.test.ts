import { UserController } from "../../../modules/controllers/user.controller";

describe("Проверка patchUser в UserController", () => {
  const databaseFakeRight = {
    update: jest
      .fn()
      .mockResolvedValue({ id: 1, name: "John", email: "john@example.com" }),
    findBy: jest.fn().mockResolvedValue({
      id: 1,
      name: "John",
      email: "john@example.com",
    }),
  };

  const databaseFakeWrong = {
    update: jest
      .fn()
      .mockResolvedValue({ id: 1, name: "John", email: "john@example.com" }),
    findBy: jest.fn().mockResolvedValue([]),
  };

  const userRight = new UserController(databaseFakeRight as any);
  const userWrong = new UserController(databaseFakeWrong as any);

  test("Проверка patchUser в UserController", async () => {
    const params: [number, string] = [1, "name"];
    const result = await userRight.patchUser(params[0], params[1], "Anton");

    expect(result).toBeInstanceOf(Object);

    expect(result).toHaveProperty("status");
    expect(result).toHaveProperty("message");
    expect(result).not.toHaveProperty("error");

    expect(result.status).toBe(true);
    expect(result.message).toBe(
      `Поле ${params[1]} в id ${params[0]} успешно измененно!`,
    );
  });

  test("Проверка patchUser в UserController c несуществующим пользователем", async () => {
    const result = await userWrong.patchUser(44, "name", "Anton");

    expect(result).toBeInstanceOf(Object);

    expect(result).toHaveProperty("status");
    expect(result).toHaveProperty("message");

    expect(result.status).toBe(false);
    expect(result.message).toBe("Такой пользователь не найден!");
  });
});
