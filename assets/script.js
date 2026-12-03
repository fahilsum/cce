/* https://github.com/fahilsum/cce */

function caesarCipher(text, shift) {
  const normalizedShift = ((shift % 26) + 26) % 26;
  let result = "";

  for (const char of text) {
    const code = char.charCodeAt(0);
    if (code >= 97 && code <= 122) {
      result += String.fromCharCode(((code - 97 + normalizedShift) % 26) + 97);
    } else if (code >= 65 && code <= 90) {
      result += String.fromCharCode(((code - 65 + normalizedShift) % 26) + 65);
    } else {
      result += char;
    }
  }

  return result;
}

function getShiftValue() {
  const shiftInput = document.getElementById("shift");
  const parsed = parseInt(shiftInput.value, 10);
  return Number.isNaN(parsed) ? 3 : Math.min(25, Math.max(1, parsed));
}

function updateCharCount(inputEl, counterEl) {
  if (!inputEl || !counterEl) return;
  counterEl.textContent = `${inputEl.value.length} karakter`;
}

function setFeedback(elementId, message) {
  const el = document.getElementById(elementId);
  if (el) {
    el.textContent = message;
  }
}

function updateShiftUI() {
  const shiftInput = document.getElementById("shift");
  const shiftBadge = document.getElementById("shiftValueBadge");
  const shiftPreview = document.getElementById("shiftPreview");
  const shift = getShiftValue();

  const progress = ((shift - 1) / 24) * 100;
  shiftInput.style.setProperty("--slider-progress", `${progress}%`);
  shiftInput.setAttribute("aria-valuetext", `Pergeseran ${shift} huruf`);

  if (shiftBadge) {
    shiftBadge.textContent = shift === 13 ? "+13 (ROT13)" : `+${shift}`;
  }

  if (shiftPreview) {
    shiftPreview.textContent = `A \u2192 ${caesarCipher("A", shift)}`;
  }

  const plaintext = document.getElementById("plaintext").value;
  const outputEl = document.getElementById("encryptedMessage");
  if (plaintext) {
    outputEl.textContent = caesarCipher(plaintext, shift);
  }
}

function encryptMessage() {
  const plaintextEl = document.getElementById("plaintext");
  const outputEl = document.getElementById("encryptedMessage");
  const text = plaintextEl.value;
  const shift = getShiftValue();

  if (!text) {
    setFeedback("encryptFeedback", "Masukkan teks terlebih dahulu sebelum melakukan enkripsi.");
    outputEl.textContent = "";
    plaintextEl.focus();
    return;
  }

  setFeedback("encryptFeedback", "");
  outputEl.textContent = caesarCipher(text, shift);
}

function bruteForce() {
  const ciphertextEl = document.getElementById("ciphertext");
  const resultEl = document.getElementById("bruteForceResult");
  const text = ciphertextEl.value;

  if (!text) {
    setFeedback("decryptFeedback", "Masukkan ciphertext terlebih dahulu untuk analisis brute-force.");
    resultEl.replaceChildren();
    ciphertextEl.focus();
    return;
  }

  setFeedback("decryptFeedback", "");
  const fragment = document.createDocumentFragment();

  for (let i = 1; i <= 25; i++) {
    const candidate = caesarCipher(text, -i);
    const rowBtn = document.createElement("button");
    rowBtn.type = "button";
    rowBtn.className = "bf-row";
    rowBtn.setAttribute("aria-label", `Salin hasil Shift ${i}`);

    const shiftTag = document.createElement("span");
    shiftTag.className = "bf-shift";
    shiftTag.textContent = `Shift ${String(i).padStart(2, "0")}`;

    const textSpan = document.createElement("span");
    textSpan.className = "bf-text";
    textSpan.textContent = candidate;

    const statusSpan = document.createElement("span");
    statusSpan.className = "bf-status";
    statusSpan.textContent = "Salin";

    rowBtn.append(shiftTag, textSpan, statusSpan);
    rowBtn.addEventListener("click", async () => {
      const ok = await copyToClipboard(candidate);
      if (ok) {
        rowBtn.classList.add("copied");
        statusSpan.textContent = "Tersalin";
        setTimeout(() => {
          rowBtn.classList.remove("copied");
          statusSpan.textContent = "Salin";
        }, 1600);
      }
    });

    fragment.appendChild(rowBtn);
  }

  resultEl.replaceChildren(fragment);
}

async function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below for restricted contexts
    }
  }

  const tempTextArea = document.createElement("textarea");
  tempTextArea.value = text;
  tempTextArea.setAttribute("readonly", "");
  tempTextArea.style.position = "fixed";
  tempTextArea.style.opacity = "0";
  document.body.appendChild(tempTextArea);
  tempTextArea.select();
  tempTextArea.setSelectionRange(0, tempTextArea.value.length);

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }
  document.body.removeChild(tempTextArea);
  return copied;
}

let copyResetTimer = null;

async function copyText() {
  const text = document.getElementById("encryptedMessage").textContent;
  const copyBtn = document.getElementById("copyBtn");
  const copyBtnText = document.getElementById("copyBtnText");

  if (!text) {
    setFeedback("encryptFeedback", "Belum ada hasil enkripsi untuk disalin.");
    return;
  }

  setFeedback("encryptFeedback", "");
  const ok = await copyToClipboard(text);
  if (!ok) {
    setFeedback("encryptFeedback", "Gagal menyalin ke clipboard.");
    return;
  }

  if (copyResetTimer) {
    clearTimeout(copyResetTimer);
  }

  copyBtn.classList.add("copied");
  copyBtnText.textContent = "Tersalin";

  copyResetTimer = setTimeout(() => {
    copyBtn.classList.remove("copied");
    copyBtnText.textContent = "Salin";
  }, 1800);
}

function setMode(mode) {
  const encryption = document.getElementById("encryptionSection");
  const decryption = document.getElementById("decryptionSection");
  const encryptTab = document.getElementById("encryptModeBtn");
  const decryptTab = document.getElementById("decryptModeBtn");

  const isEncrypt = mode === "encrypt";

  encryption.classList.toggle("hidden", !isEncrypt);
  decryption.classList.toggle("hidden", isEncrypt);

  encryptTab.classList.toggle("active", isEncrypt);
  decryptTab.classList.toggle("active", !isEncrypt);

  encryptTab.setAttribute("aria-selected", String(isEncrypt));
  decryptTab.setAttribute("aria-selected", String(!isEncrypt));
}

function toggleMode() {
  const encryption = document.getElementById("encryptionSection");
  const nextMode = encryption.classList.contains("hidden") ? "encrypt" : "decrypt";
  setMode(nextMode);
}

function clearEncryption() {
  const plaintextEl = document.getElementById("plaintext");
  plaintextEl.value = "";
  document.getElementById("encryptedMessage").textContent = "";
  setFeedback("encryptFeedback", "");
  updateCharCount(plaintextEl, document.getElementById("plaintextCount"));
  plaintextEl.focus();
}

function clearDecryption() {
  const ciphertextEl = document.getElementById("ciphertext");
  ciphertextEl.value = "";
  document.getElementById("bruteForceResult").replaceChildren();
  setFeedback("decryptFeedback", "");
  updateCharCount(ciphertextEl, document.getElementById("ciphertextCount"));
  ciphertextEl.focus();
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".fade-in").forEach((section) => {
    section.classList.add("visible");
  });

  const shiftInput = document.getElementById("shift");
  const plaintextEl = document.getElementById("plaintext");
  const ciphertextEl = document.getElementById("ciphertext");
  const plaintextCount = document.getElementById("plaintextCount");
  const ciphertextCount = document.getElementById("ciphertextCount");

  updateShiftUI();
  updateCharCount(plaintextEl, plaintextCount);
  updateCharCount(ciphertextEl, ciphertextCount);

  shiftInput.addEventListener("input", updateShiftUI);

  plaintextEl.addEventListener("input", () => {
    updateCharCount(plaintextEl, plaintextCount);
    setFeedback("encryptFeedback", "");
    const outputEl = document.getElementById("encryptedMessage");
    if (plaintextEl.value) {
      outputEl.textContent = caesarCipher(plaintextEl.value, getShiftValue());
    } else {
      outputEl.textContent = "";
    }
  });

  ciphertextEl.addEventListener("input", () => {
    updateCharCount(ciphertextEl, ciphertextCount);
    setFeedback("decryptFeedback", "");
  });
});
