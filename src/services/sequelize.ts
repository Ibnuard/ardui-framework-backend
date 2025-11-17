import { db } from "../config";

export function initSequelizewithDatabase() {
    // init sequelize instance
    db.sequelize.authenticate()
        .then(() => console.log("PostgreSQL connected"))
        .catch(err => console.error("DB error:", err));

    // sync sequelize
    db.sequelize.sync({ alter: true }).then(() => {
        console.log("Database synced");
    });
}
