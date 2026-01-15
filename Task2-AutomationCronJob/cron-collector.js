const cron = require('node-cron');
const fs = require('fs');
const path = require('path');

const SAVE_PATH = path.join(__dirname, 'cron_data');

// buat folder kalo belum ada
if (!fs.existsSync(SAVE_PATH)) {
    fs.mkdirSync(SAVE_PATH);
}

// function collect data
function collectData() {
    const now = new Date();
    
    // format tanggal MMDDYYYY
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const year = now.getFullYear();
    const date = month + day + year;
    
    // format jam HH.MM
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const time = hours + '.' + minutes;
    
    const filename = `cron_${date}_${time}.csv`;
    const filepath = path.join(SAVE_PATH, filename);
    
    // buat sample data csv
    let csvContent = 'id,name,value,timestamp\n';
    for (let i = 1; i <= 5; i++) {
        csvContent += `${i},Item${i},${Math.floor(Math.random() * 100)},${now.toISOString()}\n`;
    }
    
    fs.writeFileSync(filepath, csvContent);
    console.log('Data saved:', filename);
}

// cron schedule jam 08:00, 12:00, 15:00 WIB
cron.schedule('0 8 * * *', collectData, { timezone: "Asia/Jakarta" });
cron.schedule('0 12 * * *', collectData, { timezone: "Asia/Jakarta" });
cron.schedule('0 15 * * *', collectData, { timezone: "Asia/Jakarta" });

console.log('Cron collector started...');
console.log('Schedule: 08:00, 12:00, 15:00 WIB');

// test run sekali
collectData();
