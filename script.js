

const textInput = document.getElementById('text');
const generateButton = document.getElementById('generate');
const qrCodeContainer = document.getElementById('qr-code');

generateButton.addEventListener('click', () => {
    const text = textInput.value.trim();
    if (text) {
        generateQRCode(text);
    }
});

function generateQRCode(text) {
    const qrCode = new QRCode(qrCodeContainer, {
        text: text,
        width: 200,
        height: 200,
        colorDark: '#000',
        colorLight: '#fff',
        correctLevel: QRCode.CorrectLevel.H
    });
}


