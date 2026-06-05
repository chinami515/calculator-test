const display = document.querySelector('#display');

const numbers = document.querySelectorAll('.number');

numbers.forEach(number => {
  number.addEventListener('click', () => {
    display.value += number.dataset.number;
  });
});

const operators = document.querySelectorAll('.operator');

operators.forEach(operator => {
  operator.addEventListener('click', () => {
    display.value += operator.dataset.operator;
  });
});

const equals = document.querySelector('.equals');

equals.addEventListener('click', () => {
  display.value = eval(display.value);
});

const clear = document.querySelector('.clear');

clear.addEventListener('click', () => {
    display.value = '';
});