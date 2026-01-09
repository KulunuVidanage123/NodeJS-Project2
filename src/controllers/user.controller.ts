import { Request, Response } from "express";
import * as userService from "../services/user.service";
import { SUCCESS, ERROR } from "../utils/helper";

export const getProfile = async (req: Request, res: Response) => {
  try {
    const user = await userService.getProfile(req.user.id);
    SUCCESS(res, { code: 200, message: "Profile fetched" }, user);
  } catch (error) {
    ERROR(res, error);
  }
};

export const updateProfile = async (req: Request, res: Response) => {
  try {
    const user = await userService.updateProfile(req.user.id, req.body);
    SUCCESS(res, { code: 200, message: "Profile updated" }, user);
  } catch (error) {
    ERROR(res, error);
  }
};
