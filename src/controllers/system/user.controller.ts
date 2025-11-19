import { NextFunction, Request, Response } from "express";
import { UserCreation } from "../../models/system/user.model";
import { UserServices } from "../../services";
import { createUserSchema } from "../../schemas";
import { AppError, HttpResponse } from "../../utils";

export const createUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // validation
    const validation = createUserSchema.safeParse(req.body);

    if (!validation.success) {
      return HttpResponse.badRequest(res, validation.error.message);
    }

    // execute
    const userService = new UserServices();

    const payload = req.body as unknown as UserCreation;
    const result = await userService.createUser(payload);

    return HttpResponse.success(res, undefined, result.data);
  } catch (error) {
    next(error);
  }
};
