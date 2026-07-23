document.getElementById("btn-add").addEventListener("click", function () {
    let num1 = document.getElementById("num1").value;
    let num2 = document.getElementById("num2").value;

    fetch("/api/add/?A=" + num1 + "&B=" + num2)
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            if (data.error) {
                document.getElementById("result").textContent = "Ошибка: " + data.error;
            } else {
                document.getElementById("result").textContent = data.answer;
            }
        });
});



document.getElementById("btn-subtract").addEventListener("click", function () {
    let num1 = document.getElementById("num1").value;
    let num2 = document.getElementById("num2").value;

    fetch("/api/subtract/?A=" + num1 + "&B=" + num2)
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            if (data.error) {
                document.getElementById("result").textContent = "Ошибка: " + data.error;
            } else {
                document.getElementById("result").textContent = data.answer;
            }
        });
});

document.getElementById("btn-multiply").addEventListener("click", function () {
    let num1 = document.getElementById("num1").value;
    let num2 = document.getElementById("num2").value;

    fetch("/api/multiply/?A=" + num1 + "&B=" + num2)
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            if (data.error) {
                document.getElementById("result").textContent = "Ошибка: " + data.error;
            } else {
                document.getElementById("result").textContent = data.answer;
            }
        });
});


document.getElementById("btn-divide").addEventListener("click", function () {
    let num1 = document.getElementById("num1").value;
    let num2 = document.getElementById("num2").value;

    fetch("/api/divide/?A=" + num1 + "&B=" + num2)
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            if (data.error) {
                document.getElementById("result").textContent = "Ошибка: " + data.error;
            } else {
                document.getElementById("result").textContent = data.answer;
            }
        });
});


