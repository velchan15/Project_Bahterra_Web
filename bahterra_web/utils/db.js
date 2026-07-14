const { Pool } = require("pg");

const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "bahterra_web",
    password: "vell15bandung",
    port: 5432,
});

module.exports = pool;