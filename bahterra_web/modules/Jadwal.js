const pool = require("../utils/db");

const createJadwal = async (body) => {
    const { hari, mata_kuliah, dosen, waktu, ruangan } = body;
    await pool.query(
        "INSERT INTO jadwal (hari, mata_kuliah, dosen, waktu, ruangan) VALUES ($1, $2, $3, $4, $5)",
        [hari, mata_kuliah, dosen, waktu, ruangan]
    );
}

const getJadwal = async () => {
    const result = await pool.query("SELECT * FROM jadwal ORDER BY id DESC");
    return result;
}

const getJadwalById = async (id) => {
    const result = await pool.query("SELECT * FROM jadwal WHERE id = $1", [id]);
    return result;
}

const updateJadwal = async (id, body) => {
    const { hari, mata_kuliah, dosen, waktu, ruangan } = body;
    await pool.query(
        "UPDATE jadwal SET hari = $1, mata_kuliah = $2, dosen = $3, waktu = $4, ruangan = $5 WHERE id = $6",
        [hari, mata_kuliah, dosen, waktu, ruangan, id]
    );
}

const deleteJadwal = async (id) => {
    await pool.query("DELETE FROM jadwal WHERE id = $1", [id]);
}

module.exports = {
    createJadwal,
    getJadwal,
    getJadwalById,
    updateJadwal,
    deleteJadwal
};