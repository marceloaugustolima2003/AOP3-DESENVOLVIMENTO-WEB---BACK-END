function crc16(str) {
    let crc = 0xFFFF;
    for (let c = 0; c < str.length; c++) {
        crc ^= str.charCodeAt(c) << 8;
        for (let i = 0; i < 8; i++) {
            if (crc & 0x8000)
                crc = (crc << 1) ^ 0x1021;
            else
                crc = crc << 1;
        }
    }
    let hex = (crc & 0xFFFF).toString(16).toUpperCase();
    return hex.padStart(4, '0');
}

function generatePixPayload(chavePix, valor, merchantName, merchantCity, txid) {
    function pad(id, value) {
        let len = value.length.toString().padStart(2, '0');
        return `${id}${len}${value}`;
    }

    let payloadFormat = pad('00', '01');
    let merchantAccountInformation = pad('26', pad('00', 'br.gov.bcb.pix') + pad('01', chavePix));
    let merchantCategoryCode = pad('52', '0000');
    let transactionCurrency = pad('53', '986');
    let transactionAmount = valor > 0 ? pad('54', valor.toFixed(2)) : '';
    let countryCode = pad('58', 'BR');
    let merchantNameField = pad('59', merchantName);
    let merchantCityField = pad('60', merchantCity);
    let additionalDataField = pad('62', pad('05', txid));

    let payload = `${payloadFormat}${merchantAccountInformation}${merchantCategoryCode}${transactionCurrency}${transactionAmount}${countryCode}${merchantNameField}${merchantCityField}${additionalDataField}6304`;

    let crc = crc16(payload);
    return payload + crc;
}

console.log(generatePixPayload("minhachave@pix.com", 150.50, "Lab Dental", "Sao Paulo", "PGTO123"));
