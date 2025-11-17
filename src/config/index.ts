import * as models from "../models";
import { sequelize } from "./database";

export const db = {
    ...models,
    sequelize,
};