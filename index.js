const QRCode = require('qrcode');

QRCode.toString('https://github.com/Rench520/qr-shower', { type: 'terminal' }, function (err, data) {
  console.log(data);
});