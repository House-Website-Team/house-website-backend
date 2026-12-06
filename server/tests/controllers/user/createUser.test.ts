import { UserController } from "../../../modules/controllers/user.controller";

describe("Проверка createUser в UserController", () => {
    const databaseFakeRight = {
        save: jest.fn().mockResolvedValue({ id: 1, name: "John", email: "john@example.com" })
    };

    const userRight = new UserController(databaseFakeRight as any);

    test("Проверка createUser в UserController", async () => {
        const result = await userRight.createUser("John", "password", "john@example.com");
        
        expect(result).toBeInstanceOf(Object);

        expect(result).toHaveProperty("status");
        expect(result).toHaveProperty("message");

        expect(result.status).toBe(true);
        expect(result.message).toBe("Пользователь успешно добавлен!");
    });
});