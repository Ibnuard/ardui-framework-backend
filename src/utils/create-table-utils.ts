import { postgresTypeMap } from "../constants";

export function buildColumnDefinition(field: any): string {
    let sql = `"${field.field_name}" ${postgresTypeMap[field.field_type]}`;

    if (field.required) sql += " NOT NULL";
    if (field.unique) sql += " UNIQUE";

    if (field.default !== null && field.default !== undefined)
        sql += ` DEFAULT '${field.default}'`;

    return sql;
}
