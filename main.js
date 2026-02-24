const fromSelect = document.getElementById('from_currency');
const toSelect = document.getElementById('to_currency');
const amountInput = document.getElementById('amount');
const dateInput = document.getElementById('date_input');
const convertBtn = document.getElementById('convert_btn');
const resultDiv = document.getElementById('result');

const API_KEY = '6c3b4d54ddmsh2f07fa46d0f197cp1ac266jsn73c96f7452ec';
const API_HOST = 'currency-conversion-and-exchange-rates.p.rapidapi.com';

dateInput.max = new Date().toISOString().split("T")[0];

async function loadCurrencies() {
    try {
        const res = await fetch(https://${API_HOST}/symbols, {
            headers: { 'x-rapidapi-key': API_KEY, 'x-rapidapi-host': API_HOST }
        });
        const data = await res.json();
        
        if (data.success) {
            let options = "";
          
            const sortedSymbols = Object.entries(data.symbols).sort();

            sortedSymbols.forEach(([code, name]) => {
                options += <option value="${code}">${code} - ${name}</option>;
            });

            fromSelect.innerHTML = options;
            toSelect.innerHTML = options;

           
            fromSelect.value = "USD";
            toSelect.value = "UZS";
        }
    } catch (err) {
        resultDiv.textContent = "Davlatlar ro'yxatini yuklashda xato yuz berdi.";
    }
}

convertBtn.addEventListener('click', async () => {
    const amount = amountInput.value;
    const from = fromSelect.value;
    const to = toSelect.value;
    const date = dateInput.value;

    if (!amount || amount <= 0) {
        resultDiv.textContent = "Iltimos, miqdorni kiriting!";
        return;
    }

    resultDiv.innerHTML = '<i class="fa-solid fa-sync fa-spin"></i> Hisoblanmoqda...';

    let url = date 
        ? https://${API_HOST}/${date}?base=${from}&symbols=${to}
        : https://${API_HOST}/convert?from=${from}&to=${to}&amount=${amount};

    try {
        const res = await fetch(url, {
            headers: { 'x-rapidapi-key': API_KEY, 'x-rapidapi-host': API_HOST }
        });
        const data = await res.json();

        if (data.success) {
            let finalValue;
            if (date) {
                const rate = data.rates[to];
                finalValue = (rate * amount).toLocaleString();
                resultDiv.innerHTML = <div class="text-sm text-indigo-400 mb-1">${date} holatiga:</div> ${amount} ${from} = ${finalValue} ${to};
            } else {
                finalValue = data.result.toLocaleString();
                resultDiv.innerHTML = ${amount} ${from} = <span class="text-2xl block mt-2 text-indigo-600">${finalValue} ${to}</span>;
            }
        } else {
            resultDiv.textContent = "Ma'lumot topilmadi.";
        }
    } catch (err) {
        resultDiv.textContent = "API limit yoki tarmoq xatosi!";
    }
});

loadCurrencies();