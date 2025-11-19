import jwt from "jsonwebtoken";
import { Session, User } from "../../models";
import { AppError, HashUtils, useTransaction } from "../../utils";

export class SessionServices {
  /**
   * Login
   */

  async login(payload: { user_name: string; password: string }) {
    return useTransaction(async (t) => {
      const user = await User.findOne({
        where: {
          user_name: payload.user_name,
        },
      });

      // show reesult
      const userData = user?.get({ plain: true });

      if (!userData) {
        throw new AppError("User not found.", 400);
      }

      if (userData?.is_active == false) {
        throw new AppError("User is disabled.", 400);
      }

      if (userData.is_locked == true) {
        throw new AppError("User is locked.", 400);
      }

      // do password validation
      const isValidPassword = HashUtils.comparePassword(
        payload.password,
        userData.password
      );

      if (!isValidPassword) {
        throw new AppError("User name or password incorrect.", 400);
      }

      /**
       * Create JWT Token
       */
      const token = jwt.sign(
        {
          user_id: userData.user_id,
          user_name: userData.user_name,
          role: userData.role_id,
        },
        process.env.JWT_SECRET!,
        {
          expiresIn: "1d",
        }
      );

      // optional: refresh token
      const refreshToken = jwt.sign(
        {
          id: userData.user_id,
        },
        process.env.JWT_REFRESH_SECRET!,
        {
          expiresIn: "7d",
        }
      );

      // Save to session db
      const currentSession = await Session.findByPk(userData.user_id);

      if (currentSession) {
        await Session.update(
          { user_token: token },
          {
            where: {
              user_id: userData.user_id,
            },
            transaction: t,
          }
        );
      } else {
        await Session.create(
          {
            user_id: userData.user_id,
            user_token: token,
          },
          { transaction: t }
        );
      }

      // remove password response
      delete (userData as any)["password"];

      return {
        success: true,
        data: {
          ...userData,
          user_token: token,
          refresh_token: refreshToken,
        },
      };
    });
  }
}
