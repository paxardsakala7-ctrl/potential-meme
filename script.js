// Simple login
function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if(user === "admin" && pass === "1234") {
        window.location.href = "dashboard.html";
    } else {
        document.getElementById("error").innerText = "Wrong username or password!";
    }
}

// Store loans
let loans = [];

function addLoan() {
    const name = document.getElementById("clientName").value;
    const amount = document.getElementById("loanAmount").value;
    const interest = document.getElementById("interest").value;

    if(name && amount && interest) {
        loans.push({name, amount, interest});
        displayLoans();
    } else {
        alert("Please fill all fields!");
    }
}

function displayLoans() {
    const list = document.getElementById("loanList");
    list.innerHTML = "";
    loans.forEach((loan, index) => {
        list.innerHTML += `<li>${loan.name} - $${loan.amount} - ${loan.interest}% <button onclick="removeLoan(${index})">Remove</button></li>`;
    });
}

function removeLoan(index) {
    loans.splice(index, 1);
    displayLoans();
}