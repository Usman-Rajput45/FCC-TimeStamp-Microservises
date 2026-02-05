function testApi() {
  const dateInput = document.getElementById('dateInput').value;
  testExample(dateInput);
}

function testExample(dateValue) {
  const resultDiv = document.getElementById('result');
  const resultOutput = document.getElementById('resultOutput');

  // Build the API URL
  const apiUrl = dateValue ? `/api/${dateValue}` : '/api/';

  fetch(apiUrl)
    .then(response => response.json())
    .then(data => {
      resultOutput.textContent = JSON.stringify(data, null, 2);
      resultDiv.style.display = 'block';
    })
    .catch(error => {
      resultOutput.textContent = `Error: ${error.message}`;
      resultDiv.style.display = 'block';
    });
}

// Allow Enter key to trigger test
document.addEventListener('DOMContentLoaded', () => {
  const dateInput = document.getElementById('dateInput');
  if (dateInput) {
    dateInput.addEventListener('keypress', (event) => {
      if (event.key === 'Enter') {
        testApi();
      }
    });
  }
});
