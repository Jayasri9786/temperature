document.getElementById('convertBtn').addEventListener('click', function() {
    const temp = parseFloat(document.getElementById('temperature').value);
    const from = document.getElementById('fromUnit').value;
    const to = document.getElementById('toUnit').value;

    if (isNaN(temp)) {
        alert('Please enter a valid number');
        return;
    }

    let converted;
    if (from === to) {
        converted = temp;
    } else if (from === "C" && to === "F") {
        converted = (temp * 9/5) + 32;
    } else if (from === "C" && to === "K") {
        converted = temp + 273.15;
    } else if (from === "F" && to === "C") {
        converted = (temp - 32) * 5/9;
    } else if (from === "F" && to === "K") {
        converted = ((temp - 32) * 5/9) + 273.15;
    } else if (from === "K" && to === "C") {
        converted = temp - 273.15;
    } else if (from === "K" && to === "F") {
        converted = ((temp - 273.15) * 9/5) + 32;
    }

    // Display result
    document.getElementById('resultBox').style.display = 'block';
    document.getElementById('resultValue').textContent = converted.toFixed(2);
    document.getElementById('resultInfo').textContent = `${from} → ${to}`;

    // Add to history
    const historyList = document.getElementById('historyList');
    const item = document.createElement('div');
    item.className = 'history-item';
    item.innerHTML = `<span>${temp}°${from} → ${converted.toFixed(2)}°${to}</span>`;
    if (historyList.querySelector('.muted')) {
        historyList.innerHTML = '';
    }
    historyList.prepend(item);
});

document.getElementById('clearBtn').addEventListener('click', function() {
    document.getElementById('temperature').value = '';
    document.getElementById('resultBox').style.display = 'none';
});
