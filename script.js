// button counter
const ampButtons = document.querySelectorAll('.amp-btn');

ampButtons.forEach(button => {
  button.addEventListener('click', () => {
    const countSpan = button.previousElementSibling;
    let count = parseInt(countSpan.textContent) || 0;
    count++;
    countSpan.textContent = `${count} AMPS`;
  });
});

// removing join now button
const joinBtn = document.getElementById('btn-join');
if (joinBtn) {
  joinBtn.addEventListener('click', () => {
    joinBtn.remove();
  });
}

// preorder button & email alert
const preorderForm = document.getElementById('join-now');
if (preorderForm) {
  preorderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('email');
    const email = emailInput.value.trim();

    if (email) {
      alert(`Preorder sent to ${email}`);
      emailInput.value = "";
    } else {
      alert("Please enter your email.");
    }
  });
}