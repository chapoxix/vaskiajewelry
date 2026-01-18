document.getElementById("creatorForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const phone = document.getElementById("phone").value;

  if (!/^\d{10}$/.test(phone)) {
    alert("Phone number must be exactly 10 digits (USA).");
    return;
  }

  const creator = {
    firstName: document.getElementById("firstName").value,
    lastName: document.getElementById("lastName").value,
    email: document.getElementById("email").value,
    phone,
    age: document.getElementById("age").value,
    bank: document.getElementById("bank").value,
    address: document.getElementById("address").value,
    city: document.getElementById("city").value,
    state: document.getElementById("state").value,
    payment: document.getElementById("payment").value
  };

  localStorage.setItem("creator", JSON.stringify(creator));
  window.location.href = "/dashboard.html";
});
