import { UserController } from "../../../modules/controllers/user.controller";

describe("Проверка getUsers в UserController", () => {
  const databaseFakeRight = {
    findBy: jest
      .fn()
      .mockResolvedValue([{ id: 1, name: "John", password: "secret", email: "john@example.com" }])
  };
  const databaseFakeWrong = {
    findBy: jest.fn().mockResolvedValue(null),
  };
  const userRight = new UserController(databaseFakeRight as any);
  const userWrong = new UserController(databaseFakeWrong as any);

  // ---------------- Param ----------------

  test("Проверка getUser(Param) в UserController", async () => {
    const resultParam = await userRight.getUserParam(1);

    expect(resultParam).toBeInstanceOf(Object);

    expect(resultParam).toHaveProperty("status");
    expect(resultParam).toHaveProperty("user");

    expect(resultParam.status).toBe(true);
    expect(resultParam.user).toBeInstanceOf(Object);

    expect(resultParam.user).toHaveProperty("id");
    expect(resultParam.user).toHaveProperty("password");
    expect(resultParam.user).toHaveProperty("name");
    expect(resultParam.user).toHaveProperty("email");
  });

  test("Проверка getUser(Param) в UserController с ошибкой", async () => {
    const resultParam = await userWrong.getUserParam(1);

    expect(resultParam).toBeInstanceOf(Object);
    expect(resultParam).toEqual({
      status: false,
      message: "Произошла ошибка при получении конкретного пользователя",
      error: expect.any(Error),
    });
  });

  // ---------------- Query ----------------

  test("Проверка getUser(Query) в UserController", async () => {
    const resultQuery = await userRight.getUserQuery(1);

    expect(resultQuery).toBeInstanceOf(Object);

    expect(resultQuery).toHaveProperty("status");
    expect(resultQuery).toHaveProperty("user");

    expect(resultQuery.status).toBe(true);
    expect(resultQuery.user).toBeInstanceOf(Object);

    expect(resultQuery.user).toHaveProperty("id");
    expect(resultQuery.user).toHaveProperty("password");
    expect(resultQuery.user).toHaveProperty("name");
    expect(resultQuery.user).toHaveProperty("email");
  });

  test("Проверка getUser(Query) в UserController с ошибкой", async () => {
    const resultQuery = await userWrong.getUserQuery(1);

    expect(resultQuery).toBeInstanceOf(Object);
    expect(resultQuery).toEqual({
      status: false,
      message: "Произошла ошибка при получении конкретного пользователя",
      error: expect.any(Error),
    });
  });
});
