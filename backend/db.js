const sql = require('mssql');

const config = {
    // Görseldeki Sunucu Adı: .\SQLEXPRESS (localhost\SQLEXPRESS olarak yazılır)
    server: 'localhost', 
    database: 'BankaProjeDB',
    options: {
        encrypt: true,
        trustServerCertificate: true, // Yerel bağlantı sertifikası için şart
        integratedSecurity: true,    // Şifresiz Windows girişi için
        instanceName: 'SQLEXPRESS'    // Görseldeki instance ismin
    },
    // Windows Auth bağlantısını sağlayan sürücü
    driver: 'msnodesqlv8' 
};

const poolPromise = new sql.ConnectionPool(config)
    .connect()
    .then(pool => {
        // Bu yazı gelirse backend bitmiş demektir!
        console.log('SQL Server Bağlantısı Başarılı! ✅');
        return pool;
    })
    .catch(err => {
        console.log('Bağlantı Hatası: ', err.message);
    });

module.exports = { sql, poolPromise };