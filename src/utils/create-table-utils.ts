import { postgresTypeMap } from "../constants";

export function buildColumnDefinition(field: any): string {
    let sql = `"${field.field_name}" ${postgresTypeMap[field.field_type]}`;

    if (field.required) sql += " NOT NULL";
    if (field.unique) sql += " UNIQUE";

    if (field.default !== null && field.default !== undefined)
        sql += ` DEFAULT '${field.default}'`;

    return sql;
}


// export async function generateDynamicTable(moduleId: string) {
//     const module = await db.modules.findByPk(moduleId);
//     if (!module) throw new Error("Module not found");

//     const fields = await db.module_fields.findAll({ where: { module_id: moduleId } });

//     const tableName = module.module_name.toLowerCase().replace(/\s+/g, "_");

//     const columnDefs = fields.map(buildColumnDefinition);

//     // Kolom wajib
//     const standardColumns = [
//         `"id" SERIAL PRIMARY KEY`,
//         `"created_at" TIMESTAMP DEFAULT NOW()`,
//         `"updated_at" TIMESTAMP DEFAULT NOW()`,
//     ];

//     const sql = `
//     CREATE TABLE IF NOT EXISTS "${tableName}" (
//       ${[...standardColumns, ...columnDefs].join(",\n")}
//     );
//   `;

//     await db.sequelize.query(sql);

//     // ======== SUPPORT TABLES =========

//     if (module.support_approval) {
//         await db.sequelize.query(`
//       CREATE TABLE IF NOT EXISTS "${tableName}_approval" (
//         LIKE "${tableName}" INCLUDING ALL
//       );
//     `);
//     }

//     if (module.support_temp) {
//         await db.sequelize.query(`
//       CREATE TABLE IF NOT EXISTS "${tableName}_temp" (
//         LIKE "${tableName}" INCLUDING ALL
//       );
//     `);
//     }

//     if (module.support_view) {
//         await db.sequelize.query(`
//       CREATE TABLE IF NOT EXISTS "${tableName}_view" (
//         LIKE "${tableName}" INCLUDING ALL
//       );
//     `);
//     }

//     return { success: true, tableName };
// }
