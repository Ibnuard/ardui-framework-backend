// Database
import { sequelize } from "../config/database";

// Models
import { LayoutBuilder, Menu, Module, ModuleField, Role, Session, User } from "./system";

/** 
 * 
 * -- Associations --
 * 
*/

// User ↔ Role
Role.hasMany(User, { foreignKey: "role_id" })
User.belongsTo(Role, { foreignKey: "role_id" })

// USER ↔ SESSION
User.hasMany(Session, { foreignKey: "user_id" });
Session.belongsTo(User, { foreignKey: "user_id" });

// USER ↔ MODULE (menus table)
User.belongsToMany(Module, { through: Menu, foreignKey: "user_id" });
Module.belongsToMany(User, { through: Menu, foreignKey: "module_id" });

// MODULE ↔ LAYOUT BUILDER
Module.hasOne(LayoutBuilder, { foreignKey: "module_id" });
LayoutBuilder.belongsTo(Module, { foreignKey: "module_id" });

// LAYOUT BUILDER ↔ MODULE FIELD
LayoutBuilder.hasMany(ModuleField, { foreignKey: "layout_builder_id" });
ModuleField.belongsTo(LayoutBuilder, { foreignKey: "layout_builder_id" });

export { Role, User, Session, ModuleField, Module, Menu, LayoutBuilder, sequelize }