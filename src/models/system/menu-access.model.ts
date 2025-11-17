import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../../config/database";

export interface MenuAttributes {
  menu_id: number;
  user_id: number;
  module_id: number;
}

export interface MenuCreation extends Optional<MenuAttributes, "menu_id"> {}

export class Menu extends Model<MenuAttributes, MenuCreation>
  implements MenuAttributes {
  menu_id!: number;
  user_id!: number;
  module_id!: number;
}

Menu.init(
  {
    menu_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    user_id: { type: DataTypes.INTEGER, allowNull: false },
    module_id: { type: DataTypes.INTEGER, allowNull: false },
  },
  { sequelize, tableName: "af_menu_access" }
);
