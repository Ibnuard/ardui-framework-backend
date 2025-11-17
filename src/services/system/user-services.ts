import { User } from "../../models";
import { HashUtils, useTransaction } from "../../utils";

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
            const hashedPassword = await HashUtils.hashPassword(payload.password);

            const user = await User.create({
                ...payload,
                password: hashedPassword,
                is_active: true,
                is_locked: false
            }, { transaction: t });

            return {
                success: true,
                data: user,
            };
        })
    }
}