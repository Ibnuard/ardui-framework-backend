import { User } from "../../models";
import { AppError, HashUtils, useTransaction } from "../../utils";

export class UserServices {
  /**
   * Create new user
   */
  async createUser(payload: {
    user_name: string;
    display_name: string;
    user_email?: string | null;
    password: string;
    avatar_url?: string | null;
    role_id?: number | null;
    is_active?: boolean;
    is_locked?: boolean;
  }) {
    return useTransaction(async (t) => {
      const exist = await User.findOne({
        where: {
          user_name: payload.user_name,
        },
      });

      if (exist) {
        throw new AppError("User already exist.");
      }

      const hashedPassword = await HashUtils.hashPassword(payload.password);

      const user = await User.create(
        {
          ...payload,
          password: hashedPassword,
          is_active: true,
          is_locked: false,
        },
        { transaction: t }
      );

      const userData = user.get({ plain: true });
      delete (userData as any)["password"];

      return {
        success: true,
        data: userData,
      };
    });
  }
}
