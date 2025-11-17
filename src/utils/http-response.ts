import { Response } from "express";

export interface ApiResponse<T = unknown> {
    success: boolean;
    message: string;
    statusCode: number;
    data?: T;
}

export class HttpResponse {
    static success<T>(
        res: Response,
        message = "Success",
        data?: T,
    ) {
        const statusCode = 200;
        const body: ApiResponse<T> = { success: true, message, data, statusCode };
        return res.status(statusCode).json(body);
    }

    // ERROR HANDLERS
    static badRequest(res: Response, message = "Bad Request") {
        return this.error(res, message, 400);
    }

    static unauthorized(res: Response, message = "Unauthorized") {
        return this.error(res, message, 401);
    }

    static forbidden(res: Response, message = "Forbidden") {
        return this.error(res, message, 403);
    }

    static notFound(res: Response, message = "Not Found") {
        return this.error(res, message, 404);
    }

    static serverError(res: Response, message = "Internal Server Error") {
        return this.error(res, message, 500);
    }

    private static error(res: Response, message: string, statusCode: number) {
        const body: ApiResponse = { success: false, message, statusCode };
        return res.status(statusCode).json(body);
    }
}
