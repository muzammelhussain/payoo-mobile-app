// login button functionality
document.getElementById("btn-login").addEventListener("click", function (e) {
  e.preventDefault();
  const mobileNumber = 15808989280;
  const digitPin = 4541;
  const mobileNumberValue = document.getElementById("mobile-num").value;
  const mobileNumberValueConverted = parseInt(mobileNumberValue);
  const digitPinValue = document.getElementById("pin-num").value;
  const digitPinValueConverted = parseInt(digitPinValue);
  console.log(mobileNumberValueConverted, digitPinValueConverted);

  if (
    mobileNumberValueConverted === mobileNumber &&
    digitPinValueConverted === digitPin
  ) {
    window.location.href = "./home.html";
  } else {
    console.log("not match");
  }
});
