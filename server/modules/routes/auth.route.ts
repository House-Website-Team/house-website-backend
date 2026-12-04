import { Router } from "express";
import { AuthController } from "../controllers/auth.controller";
import { Request, Response } from "express";

const router = Router();
const authController = new AuthController();

export const authRouter = router.post(
  "/reg",
  async (req: Request, res: Response) => {
    const { name, password, email } = req.body;

    const fetchResult = await authController.reg(name, password, email);

    res.json(fetchResult);
  },
);
