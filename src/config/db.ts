import mariadb from 'mariadb';
import { PrismaClient } from '../../generated/prisma';

export const db = Object.freeze({
  pool: mariadb.createPool({
    host: 'localhost',
    port: 3306,
    user: 'root',
    password: 'password',
    database: 'db1',
  }),
});

export const prismaDB = new PrismaClient();

// export const db = mariadb.createConnection({
//   host: 'localhost',
//   port: 3306,
//   user: 'root',
//   password: 'password',
//   database: 'db1',
// });
