const express = require('express');
const app = express();
const expressLayout = require('express-ejs-layouts')
const { Pool } = require('pg');
const Jadwal = require('./modules/Jadwal');
const User = require('./modules/User');
const Tugas = require('./modules/Tugas');
const cookieParser = require("cookie-parser");
app.use(cookieParser());

const port = 5500;
app.set('view engine','ejs');
app.use(expressLayout)
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get('/', (req, res, next) => {
    const user = req.cookies['role'];
    res.render('index', {layout: 'layouts/main-layout', title : 'Bahterra Web', user})
});

app.get('/biodata', (req, res, next) => {
    const user = req.cookies['role'];
    res.render('biodata', {layout: 'layouts/main-layout', title : 'Bahterra Web | Biodata', user})
});

app.get('/jadwal', async (req, res, next) => {
    const user = req.cookies['role'];
    const result = await Jadwal.getJadwal();
    const data = result.rows;
    res.render('jadwal', {layout: 'layouts/main-layout', title : 'Bahterra Web | Jadwal', data, user});
});

app.post('/create-jadwal', async (req, res, next) => {
    console.log(req.body)
    await Jadwal.createJadwal(req.body);
    res.redirect('/jadwal');
});

app.get('/edit-jadwal/:id', async (req, res, next) => {
    const user = req.cookies['role'];
    const { id } = req.params;
    const result = await Jadwal.getJadwalById(id);
    const data = result.rows[0];
    res.render('edit-jadwal', {layout: 'edit-jadwal', title : 'Bahterra Web | Edit Jadwal', data, user});
});

app.post('/edit-jadwal/:id', async (req, res, next) => {
    const { id } = req.params;
    await Jadwal.updateJadwal(id, req.body);
    res.redirect('/jadwal');
});

app.post('/delete-jadwal/:id', async (req, res, next) => {
    const { id } = req.params;
    await Jadwal.deleteJadwal(id);
    res.redirect('/jadwal');
});

app.post('/create-tugas', async (req, res, next) => {
    await Tugas.createTugas(req.body);
    res.redirect('/tugas');
});

app.get('/tugas', async (req, res, next) => {
    const user = req.cookies['role'];
    const result = await Tugas.getTugas();
    const data = result.rows;
    res.render('tugas', {layout: 'layouts/main-layout', title : 'Bahterra Web | Tugas', data, user});
});

app.get('/edit-tugas/:id', async (req, res, next) => {
    const user = req.cookies['role'];
    const { id } = req.params;
    const result = await Tugas.getTugasById(id);
    const data = result.rows[0];
    res.render('edit-tugas', {layout: 'edit-tugas', title : 'Bahterra Web | Edit Tugas', data, user});
});

app.post('/edit-tugas/:id', async (req, res, next) => {
    const { id } = req.params;
    await Tugas.updateTugas(id, req.body);
    res.redirect('/tugas');
});

app.post('/delete-tugas/:id', async (req, res, next) => {
    const { id } = req.params;
    await Tugas.deleteTugas(id);
    res.redirect('/tugas');
});

app.get('/login', (req, res, next) => {
    res.render('login', {layout: 'login', title : 'Bahterra Web | Login'});
});

app.get('/logout', (req, res, next) => {
    res.clearCookie('role');
    res.clearCookie('user');
    res.redirect('/')
});

app.post('/login', async(req, res, next) => {
    const result = await User.login(req.body);
    if (result) {
        res.cookie('user', result.id);
        res.cookie('role', result.role);
        return res.redirect('/jadwal');
    }
    res.redirect('/login')
});

app.listen(port, () => {
    console.log(`Server is Listening at http://localhost:${port}`)
})