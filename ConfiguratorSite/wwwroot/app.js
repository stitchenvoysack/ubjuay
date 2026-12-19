// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
﻿function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
    }).catch(error => {
        console.error("Failed to copy text: ", error);
    });
}
