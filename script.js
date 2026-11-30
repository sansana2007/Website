// Display a message when the user clicks the button.
const button = document.getElementById('demoButton');
const message = document.getElementById('message');
button.addEventListener('click', function () {
  message.textContent = 'Success! JavaScript is working.';
});

// Automatically update the copyright year.
document.getElementById('year').textContent = new Date().getFullYear();
