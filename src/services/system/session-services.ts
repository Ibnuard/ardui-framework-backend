import jwt from "jsonwebtoken";
import { User } from "../../models";
import { AppError, HashUtils } from "../../utils";

export class SessionServices {
  /**
   * Login
   */

  async login(payload: { user_name: string; password: string }) {
    try {
      const user = await User.findOne({
        where: {
          user_name: payload.user_name,
        },
      });

      if (!user) {
        throw new AppError("User not found.", 400);
      }

      if (!user.is_active) {
        throw new AppError("User is disabled.", 400);
      }

      if (!user.is_locked) {
        throw new AppError("User is locked.", 400);
      }

      // do password validation
      const isValidPassword = HashUtils.comparePassword(
        payload.password,
        user.password
      );

      if (!isValidPassword) {
        throw new AppError("User name or password incorrect.", 400);
      }

      /**
       * Create JWT Token
       */
      const token = jwt.sign(
        {
          id: user.user_id,
          user_name: user.user_name,
          role: user.role_id,
        },
        process.env.JWT_SECRET!,
        {
          expiresIn: "1d",
        }
      );

      // optional: refresh token
      const refreshToken = jwt.sign(
        {
          id: user.user_id,
        },
        process.env.JWT_REFRESH_SECRET!,
        {
          expiresIn: "7d",
        }
      );

      return {
        success: true,
        data: { ...user, user_token: token, refresh_token: refreshToken },
      };
    } catch (error: any) {
      throw error;
    }
  }
}
