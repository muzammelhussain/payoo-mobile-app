//Implement Toggle Feature

// document.getElementById("add-money").addEventListener("click", function (e) {
//   document.getElementById("cashout-feature").style.display = "none";
//   document.getElementById("transfer-money-feature").style.display = "none";
//   document.getElementById("get-bonus-feature").style.display = "none";
//   document.getElementById("pay-bill-feature").style.display = "none";
//   document.getElementById("add-money-feature").style.display = "block";
// });

// document.getElementById("cashout").addEventListener("click", function (e) {
//   document.getElementById("add-money-feature").style.display = "none";
//   document.getElementById("transfer-money-feature").style.display = "none";
//   document.getElementById("get-bonus-feature").style.display = "none";
//   document.getElementById("pay-bill-feature").style.display = "none";
//   document.getElementById("cashout-feature").style.display = "block";
// });

// document
//   .getElementById("transfer-money")
//   .addEventListener("click", function (e) {
//     document.getElementById("add-money-feature").style.display = "none";
//     document.getElementById("get-bonus-feature").style.display = "none";
//     document.getElementById("pay-bill-feature").style.display = "none";
//     document.getElementById("cashout-feature").style.display = "none";
//     document.getElementById("transfer-money-feature").style.display = "block";
//   });

// document.getElementById("get-bonus").addEventListener("click", function (e) {
//   document.getElementById("add-money-feature").style.display = "none";
//   document.getElementById("pay-bill-feature").style.display = "none";
//   document.getElementById("cashout-feature").style.display = "none";
//   document.getElementById("cashout-feature").style.display = "none";
//   document.getElementById("get-bonus-feature").style.display = "block";
// });

// document.getElementById("pay-bill").addEventListener("click", function (e) {
//   document.getElementById("add-money-feature").style.display = "none";
//   document.getElementById("cashout-feature").style.display = "none";
//   document.getElementById("cashout-feature").style.display = "none";
//   document.getElementById("get-bonus-feature").style.display = "none";
//   document.getElementById("pay-bill-feature").style.display = "block";
// });

function showFeature(featureId) {
  const allFeatures = [
    "add-money-feature",
    "cashout-feature",
    "transfer-money-feature",
    "get-bonus-feature",
    "pay-bill-feature",
  ];
  // hide all
  allFeatures.forEach((id) => {
    document.getElementById(id).style.display = "none";
  });

  // show selected
  document.getElementById(featureId).style.display = "block";
}

document.getElementById("add-money").addEventListener("click", () => {
  showFeature("add-money-feature");
});

document.getElementById("cashout").addEventListener("click", () => {
  showFeature("cashout-feature");
});

document.getElementById("transfer-money").addEventListener("click", () => {
  showFeature("transfer-money-feature");
});

document.getElementById("get-bonus").addEventListener("click", () => {
  showFeature("get-bonus-feature");
});

document.getElementById("pay-bill").addEventListener("click", () => {
  showFeature("pay-bill-feature");
});

const validPin = 1234;
// section of calculating add money....
document
  .getElementById("add-money-btn")
  .addEventListener("click", function (e) {
    e.preventDefault();
    const bank = document.getElementById("bank-name").value;
    const accountNum = document.getElementById("account-num").value;
    const amount = parseInt(document.getElementById("amount").value);
    const pin = parseInt(document.getElementById("pin-number").value);
    const currentBalance = parseInt(
      document.getElementById("current-amount").innerText
    );

    if (accountNum.length < 11) {
      alert("Please provide valid account number");
      return;
    }
    if (pin !== validPin) {
      alert("pin is invalid");
      return;
    }
    const totalCurrentBalance = currentBalance + amount;
    document.getElementById("current-amount").innerText = totalCurrentBalance;
    console.log(totalCurrentBalance);
  });
