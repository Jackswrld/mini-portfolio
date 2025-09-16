const buttons = document.querySelectorAll('.asphalt, .aunty, .todo');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    if (button.innerText === 'ASPHALT PROJECT') {
      button.innerText = 'VISITED ASPHALT';
    } else if (button.innerText === 'AUNTY PORTFOLIO') {
      button.innerText = 'VISITED AUNTY';
    } else if (button.innerText === 'TODO LIST') {
      button.innerText = 'VISITED TODO LIST';
    }
  });
});
