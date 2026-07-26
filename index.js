const inputPage = document.getElementById("input-page");
const outputPage = document.getElementById("output-page");
const inputText = document.getElementById("input-text");
const outputOriginal = document.getElementById("output-original-text");
const outputTranslated = document.getElementById("output-translated-text");
const translateBtn = document.getElementById("translate-btn");
const restartBtn = document.getElementById("restart-btn");

function setLoading(isLoading) {
  if (isLoading) {
    translateBtn.textContent = "Translating...";
    translateBtn.disabled = true;
  } else {
    translateBtn.textContent = "Translate";
    translateBtn.disabled = false;
  }
}

function showError(message) {
  translateBtn.textContent = message;
  translateBtn.style.backgroundColor = "#dc2626";
  setTimeout(() => {
    translateBtn.textContent = "Translate";
    translateBtn.style.backgroundColor = "#035a9d";
  }, 3000);
}

async function handleTranslate() {
  const text = inputText.value.trim();
  if (!text) {
    showError("Enter text to translate");
    return;
  }

  const languageRadio = document.querySelector('input[name="language"]:checked');
  if (!languageRadio) {
    showError("Select a language");
    return;
  }

  setLoading(true);

  try {
    const response = await fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, language: languageRadio.value }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Translation failed");
    }

    outputOriginal.value = text;
    outputTranslated.value = data.choices[0].message.content.trim();

    inputPage.hidden = true;
    outputPage.hidden = false;
  } catch (error) {
    console.error("Translation error:", error);
    showError("Error. Try again.");
  } finally {
    setLoading(false);
  }
}

function handleRestart() {
  inputText.value = "";
  outputOriginal.value = "";
  outputTranslated.value = "";

  const checkedRadio = document.querySelector('input[name="language"]:checked');
  if (checkedRadio) checkedRadio.checked = false;

  outputPage.hidden = true;
  inputPage.hidden = false;
}

translateBtn.addEventListener("click", handleTranslate);
restartBtn.addEventListener("click", handleRestart);
