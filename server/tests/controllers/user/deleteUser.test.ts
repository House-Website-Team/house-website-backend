import { UserController } from "../../../modules/controllers/user.controller";

describe("Проверка deleteUser в UserController", () => {
    const databaseFakeRight = {
        delete: jest.fn().mockResolvedValue({ id: 1, name: "John", email: "john@example.com" }),
        findBy: jest.fn().mockResolvedValue({ id: 1, name: "John", email: "john@example.com" }),
    };
    const databaseFakeWrong = {
        delete: jest.fn().mockRejectedValue([]),
        findBy: jest.fn().mockResolvedValue([]),
    };

    const userRight = new UserController(databaseFakeRight as any);
    const userWrong = new UserController(databaseFakeWrong as any);

    // ---------------- Param ----------------

    test("Проверка deleteUser(Param) в UserController", async () => {
        const resultParam = await userRight.deleteUserParam(1);

        expect(resultParam).toBeInstanceOf(Object);

        expect(resultParam).toHaveProperty("status");
        expect(resultParam).toHaveProperty("message");

        expect(resultParam.status).toBe(true);
        expect(resultParam.message).toBe("Пользователь успешно удален!");
    })

    test("Проверка deleteUser(Param) в UserController с несуществующим пользователем", async () => {
        const resultParam = await userWrong.deleteUserParam(999);

        expect(resultParam).toBeInstanceOf(Object);

        expect(resultParam).toHaveProperty("status");
        expect(resultParam).toHaveProperty("message");
        expect(resultParam).not.toHaveProperty("error");

        expect(resultParam.status).toBe(false);
        expect(resultParam.message).toBe("Такой пользователь не найден!");
    });

    // ---------------- Query ----------------

    test("Проверка deleteUser(Param) в UserController", async () => {
        const resultParam = await userRight.deleteUserQuery(1);

        expect(resultParam).toBeInstanceOf(Object);

        expect(resultParam).toHaveProperty("status");
        expect(resultParam).toHaveProperty("message");

        expect(resultParam.status).toBe(true);
        expect(resultParam.message).toBe("Пользователь успешно удален!");
    })

    test("Проверка deleteUser(Param) в UserController с несуществующим пользователем", async () => {
        const resultParam = await userWrong.deleteUserQuery(999);

        expect(resultParam).toBeInstanceOf(Object);

        expect(resultParam).toHaveProperty("status");
        expect(resultParam).toHaveProperty("message");
        expect(resultParam).not.toHaveProperty("error");

        expect(resultParam.status).toBe(false);
        expect(resultParam.message).toBe("Такой пользователь не найден!");
    });
})