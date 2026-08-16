function convertCurrency() {

    const amount = Number(document.getElementById("amount").value);
    const fromCurrency = document.getElementById("fromCurrency").value;
    const toCurrency = document.getElementById("toCurrency").value;
    const result = document.getElementById("result");

    if (amount <= 0 || isNaN(amount)) {
        result.textContent = "Please enter a valid amount.";
        return;
    }

    const rates = {
        GBP: {
            USD: 1.27,
            EUR: 1.17,
            JPY: 190
        },

        USD: {
            GBP: 0.79,
            EUR: 0.92,
            JPY: 150
        },

        EUR: {
            GBP: 0.85,
            USD: 1.09,
            JPY: 163
        },

        JPY: {
            GBP: 0.0053,
            USD: 0.0067,
            EUR: 0.0061
        }
    };

    if (fromCurrency === toCurrency) {
        result.textContent =
            `${amount} ${fromCurrency} = ${amount} ${toCurrency}`;
        return;
    }

    const rate = rates[fromCurrency][toCurrency];
    const convertedAmount = amount * rate;

    result.textContent =
        `${amount} ${fromCurrency} = ${convertedAmount.toFixed(2)} ${toCurrency}`;
}
