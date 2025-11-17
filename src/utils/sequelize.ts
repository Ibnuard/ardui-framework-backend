import { db } from "../config";

// init seqelize database and sync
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



// use transaction wrapper
export async function useTransaction<T>(handler: (t: any) => Promise<T>) {
    const t = await db.sequelize.transaction();
    try {
        const result = await handler(t);
        await t.commit();
        return result;
    } catch (err) {
        await t.rollback();
        throw err;
    }
}
