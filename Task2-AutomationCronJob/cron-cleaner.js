const cron = require('node-cron');
const fs = require('fs');
const path = require('path');

const DATA_PATH = path.join(__dirname, 'cron_data');

// hapus file lebih dari 1 bulan
function cleanOldFiles() {
    if (!fs.existsSync(DATA_PATH)) {
        console.log('Folder tidak ditemukan, tidak ada yang dihapus.');
        return;
    }
    
    const files = fs.readdirSync(DATA_PATH);
    const oneMonthAgo = new Date();
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
    
    files.forEach(file => {
        const filepath = path.join(DATA_PATH, file);
        const stats = fs.statSync(filepath);
        
        if (stats.mtime < oneMonthAgo) {
            fs.unlinkSync(filepath);
            console.log('Deleted:', file);
        }
    });
    
    console.log('Cleansing selesai');
}

// schedule untuk jalan setiap hari jam 00:00 (tengah malam)
cron.schedule('0 0 * * *', () => {
    console.log('Running daily cleansing...');
    cleanOldFiles();
}, {
    timezone: "Asia/Jakarta"
});

console.log('Cron cleaner started...');
cleanOldFiles();
