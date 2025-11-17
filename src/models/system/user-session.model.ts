import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../../config/database";

export interface SessionAttributes {
  session_id: number;
  user_id: number;
  user_token: string;
}

export interface SessionCreation extends Optional<SessionAttributes, "session_id"> {}

export class Session extends Model<SessionAttributes, SessionCreation> {
  session_id!: number;
  user_id!: number;
  user_token!: string;
  module_access!: number[];
}

Session.init(
  {
    session_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    user_id: { type: DataTypes.INTEGER, allowNull: false },
    user_token: { type: DataTypes.STRING, allowNull: false },
  },
  { sequelize, tableName: "af_user_sessions" }
);
