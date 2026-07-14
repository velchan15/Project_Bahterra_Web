const pool = require("../utils/db");

const login = async (body) => {
    const { username, password } = body;
    const result = await pool.query("SELECT * FROM users WHERE username = $1", [username]);
    if (result.rows.length > 0) {
      const user = result.rows[0];
      const match = password === user.password;
      if (match) {
        return user;
      }
    }
}

module.exports = {
    login,
};