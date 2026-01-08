document.addEventListener('DOMContentLoaded', () => {
    const priceInput = document.getElementById('priceEur');
    const paidInput = document.getElementById('paidBgn');
    const resultBlock = document.getElementById('resultBlock');
    const resultLabel = document.getElementById('resultLabel');
    const resultOutput = document.getElementById('resultOutput');

    const EXCHANGE_RATE = 1.95583;

    const calculateChange = () => {
        let priceEur = parseFloat(priceInput.value);
        let paidBgn = parseFloat(paidInput.value);

        if (isNaN(priceEur)) priceEur = 0;
        if (isNaN(paidBgn)) paidBgn = 0;

        if (priceEur === 0 && paidBgn === 0) {
            resetState();
            return;
        }

        const paidInEur = paidBgn / EXCHANGE_RATE;
        const change = paidInEur - priceEur;

        updateUI(change);
    };

    const updateUI = (change) => {
        // Threshold for floating point precision issues
        if (change >= -0.009) {
            resultBlock.className = 'result-group status-success';
            resultLabel.innerText = 'Change Due';
            resultLabel.style.color = '#1e7a31';
            resultOutput.innerText = '€' + Math.abs(change).toFixed(2);
        } else {
            resultBlock.className = 'result-group status-error';
            resultLabel.innerText = 'Insufficient Funds';
            resultLabel.style.color = '#c41e15';
            resultOutput.innerText = '€' + Math.abs(change).toFixed(2);
        }
    };

    const resetState = () => {
        resultBlock.className = 'result-group';
        resultLabel.innerText = 'Change (EUR)';
        resultLabel.style.color = 'var(--text-secondary)';
        resultOutput.innerText = '0.00';
    };

    priceInput.addEventListener('input', calculateChange);
    paidInput.addEventListener('input', calculateChange);

    priceInput.addEventListener('focus', (e) => e.target.select());
    paidInput.addEventListener('focus', (e) => e.target.select());
});