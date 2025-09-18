let balance = 10000; // Initial balance
const correctPin = "1234"; // Example PIN

function login() {
  const pin = document.getElementById("pin").value;
  const loginMsg = document.getElementById("login-msg");

  if (pin === correctPin) {
    document.getElementById("login-section").classList.add("hidden");
    document.getElementById("menu-section").classList.remove("hidden");
    loginMsg.textContent = "";
  } else {
    loginMsg.textContent = "❌ Incorrect PIN!";
  }
}

function checkBalance() {
  document.getElementById("message").textContent = `💰 Your Balance: $${balance}`;
}

function depositMoney() {
  let amount = prompt("Enter amount to deposit:");
  amount = parseFloat(amount);

  if (!isNaN(amount) && amount > 0) {
    balance += amount;
    document.getElementById("message").textContent = `✅ Deposited: $${amount}. New Balance: $${balance}`;
  } else {
    document.getElementById("message").textContent = "⚠️ Invalid Amount!";
  }
}

function withdrawMoney() {
  let amount = prompt("Enter amount to withdraw:");
  amount = parseFloat(amount);

  if (!isNaN(amount) && amount > 0) {
    if (amount <= balance) {
      balance -= amount;

      // 🔹 Calculate notes breakdown
      let notes = {};
      let denominations = [1000, 500, 100, 50, 10];
      let remaining = amount;

      denominations.forEach(note => {
        notes[note] = Math.floor(remaining / note);
        remaining = remaining % note;
      });

      // 🔹 Prepare detailed sentence
      let noteDetails = "📝 You received: ";
      for (let note in notes) {
        if (notes[note] > 0) {
          noteDetails += `${notes[note]} note(s) of ${note}, `;
        }
      }
      noteDetails = noteDetails.slice(0, -2) + "."; // remove last comma and add dot

      document.getElementById("message").textContent =
        `💵 Withdrawn: $${amount}\nRemaining Balance: $${balance}\n${noteDetails}`;

    } else {
      document.getElementById("message").textContent = "⚠️ Insufficient Balance!";
    }
  } else {
    document.getElementById("message").textContent = "⚠️ Invalid Amount!";
  }
}

function exitATM() {
  document.getElementById("menu-section").classList.add("hidden");
  document.getElementById("login-section").classList.remove("hidden");
  document.getElementById("pin").value = "";
  document.getElementById("message").textContent = "";
  alert("👋 Thank you for using the ATM!");
}
