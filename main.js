const buttons = document.querySelectorAll('#family-buttons button');
const messageContainer = document.getElementById('message-container');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    messageContainer.classList.add('show');
  });
});