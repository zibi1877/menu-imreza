// Wklej tutaj adres wdrożenia Google Apps Script w następnym kroku.
const GOOGLE_SCRIPT_URL = "WKLEJ_TUTAJ_ADRES_APPS_SCRIPT";

const form = document.getElementById("menuForm");
const button = document.getElementById("submitBtn");
const statusBox = document.getElementById("status");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (GOOGLE_SCRIPT_URL.includes("WKLEJ_TUTAJ")) {
    statusBox.className = "status error";
    statusBox.textContent = "Formularz nie jest jeszcze połączony z Arkuszem Google.";
    return;
  }

  button.disabled = true;
  button.textContent = "Wysyłanie…";
  statusBox.textContent = "";

  const data = Object.fromEntries(new FormData(form).entries());
  data.timestampClient = new Date().toISOString();

  try {
    await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {"Content-Type": "text/plain;charset=utf-8"},
      body: JSON.stringify(data)
    });

    form.reset();
    statusBox.className = "status success";
    statusBox.textContent = "Dziękujemy. Odpowiedź została zapisana.";
  } catch (error) {
    statusBox.className = "status error";
    statusBox.textContent = "Nie udało się wysłać odpowiedzi. Spróbuj ponownie.";
  } finally {
    button.disabled = false;
    button.textContent = "Wyślij odpowiedź";
  }
});
