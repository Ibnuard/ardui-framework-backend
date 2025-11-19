import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../../config/database";

export interface UserAttributes {
  user_id: number;
  user_name: string;
  display_name: string;
  user_email?: string | null;
  password: string;
  avatar_url?: string | null;
  role_id?: number | null;
  is_active: boolean;
  is_locked: boolean;
}

export interface UserCreation extends Optional<UserAttributes, "user_id"> {}

export class User
  extends Model<UserAttributes, UserCreation>
  implements UserAttributes
{
  declare user_id: number;
  declare user_name: string;
  declare user_email: string | null;
  declare display_name: string;
  declare password: string;
  declare avatar_url: string | null;
  declare role_id: number | null;
  declare is_active: boolean;
  declare is_locked: boolean;
}

User.init(
  {
    user_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    user_name: { type: DataTypes.STRING, allowNull: false },
    display_name: { type: DataTypes.STRING, allowNull: false },
    user_email: { type: DataTypes.STRING },
    password: { type: DataTypes.STRING, allowNull: false },
    avatar_url: { type: DataTypes.STRING },
    role_id: { type: DataTypes.INTEGER },
    is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
    is_locked: { type: DataTypes.BOOLEAN, defaultValue: false },
  },
  { sequelize, tableName: "users" }
);
