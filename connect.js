
const webAppURL = "https://script.google.com/macros/s/AKfycbzhyZWSkd3vrM8MvMz63y3FTDpyLsvzzMWe5RcjCx9zZg6zypvEuzclozvklYJ7CC88/exec"; // Replace with your Web App URL

document.getElementById("emailForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(e.target);
  const params = new URLSearchParams(formData);

  try {
    const response = await fetch(webAppURL, {
      method: "POST",
      body: params,
      headers: { "Content-Type": "application/x-www-form-urlencoded" }
    });

    const result = await response.json();

    if (result.error) {
      alert("Error: " + result.error);
    } else {
      alert(`Emails sent: ${result.success} / ${result.total}`);
    }
  } catch (err) {
    alert("Failed to send emails: " + err.message);
  }
});

