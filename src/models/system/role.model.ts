import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../../config/database";

export interface RoleAttributes {
  role_id: number;
  role_name: string;
  role_type: string | null;
}

export interface RoleCreation extends Optional<RoleAttributes, "role_id"> {}

export class Role
  extends Model<RoleAttributes, RoleCreation>
  implements RoleAttributes
{
  declare role_id: number;
  declare role_name: string;
  declare role_type: string | null;
}

Role.init(
  {
    role_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    role_name: { type: DataTypes.STRING, allowNull: false },
    role_type: { type: DataTypes.STRING },
  },
  { sequelize, tableName: "roles" }
);
