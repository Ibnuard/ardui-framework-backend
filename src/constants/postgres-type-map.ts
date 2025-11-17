export const postgresTypeMap: Record<string, string> = {
    string: "VARCHAR(255)",
    textarea: "TEXT",
    number: "INTEGER",
    decimal: "NUMERIC(12,2)",
    boolean: "BOOLEAN",
    date: "DATE",
    datetime: "TIMESTAMP",
    file: "VARCHAR(255)",
    select: "VARCHAR(255)",
};
