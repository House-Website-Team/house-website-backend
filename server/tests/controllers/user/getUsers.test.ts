import { UserController } from "../../../modules/controllers/user.controller";

describe("Проверка getUsers в UserController", () => {
  const databaseFakeRight = {
    find: jest.fn().mockResolvedValue([
      { id: 1, name: "John", email: "john@example.com" },
      { id: 2, name: "Jane", email: "jane@example.com" },
    ]),
  };
  const databaseFakeWrong = {
    find: jest.fn().mockResolvedValue([]),
  };
  const userRight = new UserController(databaseFakeRight as any);
  const userWrong = new UserController(databaseFakeWrong as any);

  test("Проверка getUsers в UserController", async () => {
    const result = await userRight.getUsers();

    expect(result).toBeInstanceOf(Object);
    expect(result).toHaveProperty("status");
    expect(result).toHaveProperty("users");
    expect(result.status).toBe(true);
    expect(result.users).toBeInstanceOf(Array);
  });

  test("Проверка getUsers в UserController с ошибкой (пустая база данных)", async () => {
    const result = await userWrong.getUsers();

    expect(result).toBeInstanceOf(Object);
    
    expect(result).toHaveProperty("status");
    expect(result).toHaveProperty("message");

    expect(result.status).toBe(false);
    expect(result.message).toBe("Пользователей в базе данных не найдено!");
    expect(result).not.toHaveProperty("users");
  });
});
