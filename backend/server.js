const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// SQL yerine şimdilik eldeki veriler
const bankalar = [
    { BankaID: 1, BankaAdi: 'Ziraat Bankası', SubeSayisi: 1750, CalisanSayisi: 24500, KarOrani: 42.5 },
    { BankaID: 2, BankaAdi: 'İş Bankası', SubeSayisi: 1200, CalisanSayisi: 20300, KarOrani: 38.2 },
    { BankaID: 3, BankaAdi: 'Garanti BBVA', SubeSayisi: 850, CalisanSayisi: 18600, KarOrani: 36.0 }
];

// Banka Listesi API
app.get('/api/bankalar', (req, res) => {
    res.json(bankalar);
});

// Giriş API (Admin/Customer ayrımı için)
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    if (email === 'pinar@ybs.com' && password === '123456') {
        res.json({ success: true, user: { UserName: 'Pınar', UserRole: 'Admin' } });
    } else {
        res.status(401).json({ success: false, message: 'Hatalı giriş!' });
    }
});

app.listen(5000, () => console.log('Backend (SQL-Siz Mod) 5000 portunda hazır... 🚀'));