# Task 2 - Cron Job Automation

Script untuk collect data otomatis.

## Cara trigger

```bash
npm install
```

### Collector
```bash
node cron-collector.js
```

Collect data otomatis setiap di jam 08:00, 12:00, 15:00 WIB. File disimpan di folder `cron_data/`

**Note:** Script akan langsung running dan generate 1 file CSV saat pertama kali ditrigger untuk testing.


### Cleaner
Script untuk hapus data di atas 1 bulan otomatis.
```bash
node cron-cleaner.js
```

Cleaner jalan otomatis setiap jam 00:00 WIB, dan hapus file yang lebih dari 1 bulan.

**Note:** Script akan langsung cek file saat pertama kali ditrigger. Tapi hanya hapus file yang umurnya **lebih dari 1 bulan**. File baru tidak akan dihapus.
