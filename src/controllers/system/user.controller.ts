import { Request, Response } from "express"
import { UserCreation } from "../models/system/user.model"
import { UserServices } from "../services"
import { HttpResponse } from "../utils"
import { createUserSchema } from "../schemas"

export const createUser = async (req: Request, res: Response) => {
    try {
        // validation
        const validation = createUserSchema.safeParse(req.body)

        if (!validation.success) {
            return HttpResponse.badRequest(res, validation.error.message)
        }

        // execute
        const userService = new UserServices()

        const payload = req.body as unknown as UserCreation
        const result = await userService.createUser(payload)

        // if (!result.success) {
        //     return HttpResponse.badRequest(res, result.message)
        // }

        return HttpResponse.success(res, undefined, result.data)
    } catch (error: any) {
        return HttpResponse.serverError(res, error.message)
    }
}