import { Request, Response } from "express";
import * as authService from "../services/auth.service";
import { SUCCESS, ERROR } from "../utils/helper";

export const register = async (req: Request, res: Response) => {
  try {
    const user = await authService.register(req.body);
    SUCCESS(res, { code: 201, message: "User registered successfully" }, user);
  } catch (error) {
    ERROR(res, error);
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const data = await authService.login(req.body);
    SUCCESS(res, { code: 200, message: "Login successful" }, data);
  } catch (error) {
    ERROR(res, error);
  }
};
