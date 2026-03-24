import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "./Entity/User"

export const AppDataSource = new DataSource({
    type: "mysql",
    host: "localhost",
    username: "root",
    password: "root",
    port: 3306,
    database: "testdb",
    entities: [ User ],
    synchronize: true,
    logging: false
});