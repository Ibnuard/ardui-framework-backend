import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../../config/database";

export interface LayoutBuilderAttributes {
  layout_builder_id: number;
  module_id: number;
}

export interface LayoutBuilderCreation extends Optional<LayoutBuilderAttributes, "layout_builder_id"> {}

export class LayoutBuilder extends Model<LayoutBuilderAttributes, LayoutBuilderCreation> {
  layout_builder_id!: number;
  module_id!: number;
}

LayoutBuilder.init(
  {
    layout_builder_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    module_id: { type: DataTypes.INTEGER, allowNull: false },
  },
  { sequelize, tableName: "af_layout_builders" }
);
