// let isOn = false;

// function toggleLight() {
//   const bulb = document.getElementById("bulb");

//   if (isOn) {
//     bulb.src = "https://www.w3schools.com/js/pic_bulboff.gif";
//     isOn = false;
//   } else {
//     bulb.src = "https://www.w3schools.com/js/pic_bulbon.gif";
//     isOn = true;
//   }
// }
    const colorThemes = ["#f44336", "#2196f3", "#4caf50", "#ff9800", "#9c27b0"];
    let secretNumber = Math.floor(Math.random() * 5) + 1;
    let attempts = 0;
    const maxAttempts = 3;

    function checkGuess() {
      const userInput = document.getElementById("userGuess").value;
      const guess = parseInt(userInput);
      const message = document.getElementById("message");

      if (!guess || guess < 1 || guess > 5) {
        message.textContent = "⛔ Please enter a number between 1 and 5.";
        return;
      }

      document.body.style.backgroundColor = colorThemes[guess - 1];
      attempts++;

      if (guess === secretNumber) {
        message.textContent = "✅ You got it!";
        document.body.style.backgroundColor = "#4caf50"; // Green for correct
        disableInput();
      } else {
        if (attempts >= maxAttempts) {
          message.textContent = `❌ Out of attempts! The correct number was ${secretNumber}.`;
          document.body.style.backgroundColor = "#f44336"; // Red for fail
          disableInput();
        } else {
          message.textContent = guess < secretNumber ? "📉 Too Low! Try again." : "📈 Too High! Try again.";
        }
      }
    }

    function disableInput() {
      document.getElementById("userGuess").disabled = true;
    }
