const pool = require("../utils/db");

const createTugas = async (body) => {
    const { judul, dosen, deskripsi } = body;
    await pool.query(
        "INSERT INTO tugas (judul, dosen, deskripsi) VALUES ($1, $2, $3)",
        [judul, dosen, deskripsi]
    );
}

const getTugas = async () => {
    const result = await pool.query("SELECT * FROM tugas ORDER BY id DESC");
    return result;
}

const getTugasById = async (id) => {
    const result = await pool.query("SELECT * FROM tugas WHERE id = $1", [id]);
    return result;
}

const updateTugas = async (id, body) => {
    const { judul, dosen, deskripsi } = body;
    await pool.query(
        "UPDATE tugas SET judul = $1, dosen = $2, deskripsi = $3, WHERE id = $4",
        [judul, dosen, deskripsi, id]
    );
}

const deleteTugas = async (id) => {
    await pool.query("DELETE FROM tugas WHERE id = $1", [id]);
}

module.exports = {
    createTugas,
    getTugas,
    getTugasById,
    updateTugas,
    deleteTugas
};