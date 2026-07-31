const BALANCE_KEY = "alkewallet_balance";
const TRANSACTIONS_KEY = "alkewallet_transactions";
const DEFAULT_BALANCE = 1482300;

// Historial de ejemplo Mock data.
const SEED_TRANSACTIONS = [
  { type: "deposit", amount: 50000, date: "2026-07-12T14:32:00" },
  { type: "send", amount: 12000, recipient: "Camila Rojas", date: "2026-07-10T18:20:00" },
  { type: "send", amount: 8500, recipient: "Benjamín Soto", date: "2026-07-08T09:47:00" },
  { type: "deposit", amount: 20000, date: "2026-07-05T11:15:00" }
];

// Lee el saldo guardado. Si todavía no existe (primera vez que se abre
// el sitio), lo crea con mock data por defecto.
function getBalance() {
  const stored = localStorage.getItem(BALANCE_KEY);
  if (stored === null) {
    localStorage.setItem(BALANCE_KEY, DEFAULT_BALANCE);
    return DEFAULT_BALANCE;
  }
  return Number(stored);
}

// Guarda un nuevo saldo. localStorage solo guarda texto, así que
// convertimos el número a string automáticamente al guardarlo. //Explorar más.
function setBalance(newAmount) {
  localStorage.setItem(BALANCE_KEY, newAmount);
}

// Formatea un número como "$482.300" pesos chilenos).
function formatBalance(amount) {
  return "$" + amount.toLocaleString("es-CL");
}

// Historial de transacciones //

// Lee el historial guardado. Si todavía no existe, lo crea con los
// movimientos de ejemplo (SEED_TRANSACTIONS).
function getTransactions() {
  const stored = localStorage.getItem(TRANSACTIONS_KEY);
  if (stored === null) {
    localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(SEED_TRANSACTIONS));
    return SEED_TRANSACTIONS;
  }
  return JSON.parse(stored);
}

// Agrega un movimiento nuevo (depósito o envío) al principio del
// historial, para que quede primero en la lista, y lo guarda.
function addTransaction(type, amount, recipient) {
  const transactions = getTransactions();
  const newTransaction = {
    type: type,
    amount: amount,
    date: new Date().toISOString()
  };
  if (recipient) {
    newTransaction.recipient = recipient;
  }
  transactions.unshift(newTransaction);
  localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(transactions));
  return transactions;
}

// Formatea la fecha ISO guardada como "12 jul · 14:32".
function formatTransactionDate(isoString) {
  const parsedDate = new Date(isoString);
  const datePart = parsedDate.toLocaleDateString("es-CL", { day: "2-digit", month: "short" });
  const timePart = parsedDate.toLocaleTimeString("es-CL", { hour: "2-digit", minute: "2-digit", hour12: false });
  return datePart + " · " + timePart;
}

// El <li> se usa tanto en menu.html (últimos 3 movimientos) como en
// transactions.html (historial completo), para que ambas pantallas
// se vean exactamente iguales.
function buildTransactionRow(transaction) {
  const isDeposit = transaction.type === "deposit";
  const iconClass = isDeposit ? "transaction-icon-in" : "transaction-icon-out";
  const iconGlyph = isDeposit ? "bi-arrow-down-circle" : "bi-arrow-up-circle";
  const amountClass = isDeposit ? "positive" : "negative";
  const sign = isDeposit ? "+" : "-";

  let label = isDeposit ? "Depósito" : "Envío";
  if (!isDeposit && transaction.recipient) {
    label = "Envío a " + transaction.recipient;
  }

  const li = document.createElement("li");

  const icon = document.createElement("span");
  icon.className = "transaction-icon " + iconClass;
  icon.innerHTML = '<i class="bi ' + iconGlyph + '"></i>';

  const info = document.createElement("span");
  info.className = "transaction-info";

  const typeSpan = document.createElement("span");
  typeSpan.className = "transaction-type";
  typeSpan.textContent = label;

  const dateSpan = document.createElement("span");
  dateSpan.className = "transaction-date";
  dateSpan.textContent = formatTransactionDate(transaction.date);

  info.appendChild(typeSpan);
  info.appendChild(dateSpan);

  const amount = document.createElement("strong");
  amount.className = "transaction-amount " + amountClass;
  amount.textContent = sign + "$" + transaction.amount.toLocaleString("es-CL");

  li.appendChild(icon);
  li.appendChild(info);
  li.appendChild(amount);

  return li;
}

// Pinta una lista de transacciones dentro del <ul> indicado (lo vacía
// primero y arma cada <li> con buildTransactionRow).
function renderTransactionsList(listElement, transactions) {
  listElement.innerHTML = "";
  transactions.forEach(function (transaction) {
    listElement.appendChild(buildTransactionRow(transaction));
  });
}
