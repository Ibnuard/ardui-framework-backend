import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../../config/database";

export interface ModuleFieldAttributes {
  module_field_id: number;
  layout_builder_id: number;
  name: string;
  type: string;
  required: boolean;
  validation?: string | null;
  order: number;
  label?: string | null;
  placeholder?: string | null;
}

export interface ModuleFieldCreation extends Optional<ModuleFieldAttributes, "module_field_id"> { }

export class ModuleField extends Model<ModuleFieldAttributes, ModuleFieldCreation> {
  module_field_id!: number;
  layout_builder_id!: number;
  name!: string;
  type!: string;
  required!: boolean;
  validation!: string | null;
  order!: number;
  label!: string | null;
  placeholder!: string | null;
}

ModuleField.init(
  {
    module_field_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    layout_builder_id: { type: DataTypes.INTEGER, allowNull: false },
    name: { type: DataTypes.STRING, allowNull: false },
    type: { type: DataTypes.STRING, allowNull: false },
    required: { type: DataTypes.BOOLEAN, defaultValue: false },
    validation: { type: DataTypes.STRING },
    order: { type: DataTypes.INTEGER, allowNull: false },
    label: { type: DataTypes.STRING },
    placeholder: { type: DataTypes.STRING },
  },
  { sequelize, tableName: "module_fields" }
);
