
const rules = [
    {
        test: p => p.length >= 12,
        tip: "Сделайте не менее 12 символов"
    },
    {
        test: p => /[a-zа-яё]/.test(p),
        tip: "Добавьте строчные буквы"
    },
    {
        test: p => /[A-ZА-ЯЁ]/.test(p),
        tip: "Добавьте заглавные буквы"
    },
    {
        test: p => /[0-9]/.test(p),
        tip: "Добавьте цифры"
    },
    {
        test: p => /[^A-Za-zА-Яа-яЁё0-9]/.test(p),
        tip: "Добавьте спецсимволы"
    }
];

// Показать или скрыть пароль
document.getElementById("showPassword")
.addEventListener("change", function() {
    document.getElementById("password").type =
        this.checked ? "text" : "password";
});

// Проверка пароля
document.getElementById("check")
.addEventListener("click", () => {

    const password = document.getElementById("password").value;

    const result = document.getElementById("result");
    const length = document.getElementById("length");
    const tips = document.getElementById("tips");

    // Показываем длину пароля
    length.textContent = "Длина пароля: " + password.length + " символов";

    // Проверяем популярные пароли
    const popular = ["123456", "qwerty", "password"];

    if (popular.includes(password.toLowerCase())) {
        result.textContent = "Очень популярный пароль";
        result.style.color = "red";
        tips.innerHTML = "";
        return;
    }

    // Проверка надёжности
    const failed = rules.filter(rule => !rule.test(password));
    const score = rules.length - failed.length;

    if (score <= 2) {
        result.textContent = "Слабый пароль";
        result.style.color = "red";
    } else if (score <= 4) {
        result.textContent = "Средний пароль";
        result.style.color = "orange";
    } else {
        result.textContent = "Надёжный пароль";
        result.style.color = "green";
    }

    tips.innerHTML = failed
        .map(rule => "<li>" + rule.tip + "</li>")
        .join("");
});
