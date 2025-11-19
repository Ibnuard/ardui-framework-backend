import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../../config/database";

export interface SessionAttributes {
  session_id: number;
  user_id: number;
  user_token: string;
}

export interface SessionCreation
  extends Optional<SessionAttributes, "session_id"> {}

export class Session
  extends Model<SessionAttributes, SessionCreation>
  implements SessionAttributes
{
  declare session_id: number;
  declare user_id: number;
  declare user_token: string;
  declare module_access: number[];
}

Session.init(
  {
    session_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    user_id: { type: DataTypes.INTEGER, allowNull: false },
    user_token: { type: DataTypes.STRING, allowNull: false },
  },
  { sequelize, tableName: "sessions" }
);
