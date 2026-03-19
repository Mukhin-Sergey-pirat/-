//1
const name = document.getElementById('registrationForm')
name.addEventListener('submit', function(event) {
  event.preventDefault();

  const name = document.getElementById('name').value;
  const age = parseInt(document.getElementById('age').value);

  if (!name) {
    alert('Введите имя');
  } else if (isNaN(age) || age < 18) {
    alert('Доступ только 18+');
  } else {
    alert('Регистрация успешна');
  }
});

//2

document.addEventListener('DOMContentLoaded', function() {
  let username = localStorage.getItem('username');

  if (!username) {
    username = prompt('Введите ваше имя:');
    if (username) {
      localStorage.setItem('username', username);
    }
  }

  if (username) {
    document.getElementById('greeting').textContent = `Привет, ${username}!`;
  }
});

//3 

let totalAmount = 0;
const totalElement = document.getElementById('totalAmount');

document.querySelectorAll('button[data-price]').forEach(button => {
  button.addEventListener('click', function() {
    const price = parseInt(this.getAttribute('data-price'));
    totalAmount += price;
    totalElement.textContent = totalAmount;
  });
});

//4
const notifyBtn = document.getElementById('notifyBtn')
notifyBtn.addEventListener('click', function() {
  setTimeout(function() {
    alert('Напоминание: сделайте перерыв');
  }, 3000);
});

//5
const pizzaForm = document.getElementById('pizzaForm')
pizzaForm.addEventListener('submit', function(event) {
  event.preventDefault();

  const pizzaName = document.getElementById('pizzaName').value;
  const size = document.getElementById('size').value;

  const orderResult = document.getElementById('orderResult');

  if (!pizzaName) {
    alert('Пожалуйста, заполните имя');
  } else {
    const sizeText = {
      small: 'маленькую',
      medium: 'среднюю',
      large: 'большую'
    }[size];

    alert(`${pizzaName} заказал ${sizeText} пиццу`);
  }
});