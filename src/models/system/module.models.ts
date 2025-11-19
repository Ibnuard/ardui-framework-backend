import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../../config/database";

export interface ModuleAttributes {
  module_id: number;
  module_name: string;
  module_label: string;
  parent_id?: number | null;
  module_icon?: string | null;
  use_layout_builder: boolean;
  use_view: boolean;
  use_edit: boolean;
  use_add: boolean;
  use_detail: boolean;
  use_approval: boolean;
  view_url?: string | null;
  edit_url?: string | null;
  add_url?: string | null;
  detail_url?: string | null;
  approval_url?: string | null;
}

export interface ModuleCreation
  extends Optional<ModuleAttributes, "module_id"> {}

export class Module
  extends Model<ModuleAttributes, ModuleCreation>
  implements ModuleAttributes
{
  declare module_id: number;
  declare module_name: string;
  declare module_label: string;
  declare parent_id: number | null;
  declare module_icon: string | null;
  declare use_layout_builder: boolean;
  declare use_view: boolean;
  declare use_edit: boolean;
  declare use_add: boolean;
  declare use_detail: boolean;
  declare use_approval: boolean;
  declare view_url: string | null;
  declare edit_url: string | null;
  declare add_url: string | null;
  declare detail_url: string | null;
  declare approval_url: string | null;
}

Module.init(
  {
    module_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    module_name: { type: DataTypes.STRING, allowNull: false },
    module_label: { type: DataTypes.STRING, allowNull: false },
    parent_id: { type: DataTypes.INTEGER },
    module_icon: { type: DataTypes.STRING },
    use_layout_builder: { type: DataTypes.BOOLEAN, defaultValue: false },
    use_view: { type: DataTypes.BOOLEAN, defaultValue: false },
    use_edit: { type: DataTypes.BOOLEAN, defaultValue: false },
    use_add: { type: DataTypes.BOOLEAN, defaultValue: false },
    use_detail: { type: DataTypes.BOOLEAN, defaultValue: false },
    use_approval: { type: DataTypes.BOOLEAN, defaultValue: false },
    view_url: { type: DataTypes.STRING },
    edit_url: { type: DataTypes.STRING },
    add_url: { type: DataTypes.STRING },
    detail_url: { type: DataTypes.STRING },
    approval_url: { type: DataTypes.STRING },
  },
  { sequelize, tableName: "modules" }
);
