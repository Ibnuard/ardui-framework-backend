import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../../config/database";

export interface UserAttributes {
  user_id: number;
  username: string;
  display_name: string;
  password: string;
  avatar_url?: string | null;
  role_id?: number | null;
  is_active: boolean;
  is_locked: boolean
}

export interface UserCreation extends Optional<UserAttributes, "user_id"> {}

export class User extends Model<UserAttributes, UserCreation>
  implements UserAttributes {
  public user_id!: number;
  public username!: string;
  public display_name!: string;
  public password!: string;
  public avatar_url!: string | null;
  public role_id!: number | null;
  public is_active!: boolean;
  public is_locked!: boolean;
}

User.init(
  {
    user_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    username: { type: DataTypes.STRING, allowNull: false },
    display_name: { type: DataTypes.STRING, allowNull: false },
    password: { type: DataTypes.STRING, allowNull: false },
    avatar_url: { type: DataTypes.STRING },
    role_id: { type: DataTypes.INTEGER },
    is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
    is_locked: { type: DataTypes.BOOLEAN, defaultValue: false },
  },
  { sequelize, tableName: "af_users" }
);
