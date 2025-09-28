async function fetchStock(name, symbol) {
  return {
    name: name,
    id: symbol,
    close: (1000 + Math.random() * 100).toFixed(2),
    open: (1000 + Math.random() * 100).toFixed(2),
    high: (1100 + Math.random() * 100).toFixed(2),
    low: (900 + Math.random() * 100).toFixed(2),
    vol: Math.floor(Math.random() * 1000000)
  };
}

async function loadStocks() {
  const names = ["Antam","Merdeka Gold Resources","Merdeka Copper Gold", "Surya Semesta Internusa", "Goto"];
  const symbols = ["ANTM.JK", "EMAS.JK", "MDKA.JK", "SSIA.JK", "GOTO.JK"];
  const tbody = document.querySelector("#stockTable tbody");
  tbody.innerHTML = "";

  for (let i = 0; i < symbols.length; i++) {
    const stock = await fetchStock(names[i], symbols[i]);
    tbody.innerHTML += `
      <tr>
        <td data-label="Nama">${stock.name}</td>
        <td data-label="Id">${stock.id}</td>
        <td data-label="Saat ini">${stock.close}</td>
        <td data-label="Open" class="col-Open">${stock.open}</td>
        <td data-label="High" class="col-High">${stock.high}</td>
        <td data-label="Low" class="col-Low">${stock.low}</td>
        <td data-label="Vol">${stock.vol}</td>
      </tr>
    `;
  }
}

loadStocks();
setInterval(loadStocks, 60000); 
