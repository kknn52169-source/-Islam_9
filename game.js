if (window.top !== window.self) {
  window.top.location = window.self.location;
}

document.addEventListener("keydown", function (e) {
  if (
    e.key === "F12" ||
    (e.ctrlKey && e.shiftKey && (e.key === "I" || e.key === "J" || e.key === "C")) ||
    (e.ctrlKey && e.key === "U") ||
    (e.metaKey && e.key === "I")
  ) {
    e.preventDefault();
    alert("الوصول مرفوض");
  }
});

setTimeout(() => {
  console.log("تحذير");
  console.log("لا تكتب أو تلصق أي شيء هنا. قد يتم سرقة بياناتك.");
}, 1000);

document.addEventListener("contextmenu", function (e) {
  e.preventDefault();
});

document.addEventListener("copy", function (e) {
  e.preventDefault();
});

document.addEventListener("cut", function (e) {
  e.preventDefault();
});

document.addEventListener("paste", function (e) {
  e.preventDefault();
});

document.addEventListener("dragstart", function (e) {
  e.preventDefault();
});

function sanitizeInput(input) {
  return input
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;");
}

function encryptInput(input) {
  return btoa(unescape(encodeURIComponent(input)));
}

function decryptInput(encoded) {
  return decodeURIComponent(escape(atob(encoded)));
}

let captchaCode = "";

function generateCaptcha() {
  captchaCode = Math.random().toString(36).substring(2, 7);
  const el = document.getElementById("captchaText");
  if (el) el.textContent = "رمز التحقق: " + captchaCode;
}

function validateCaptcha(input) {
  return input.trim().toLowerCase() === captchaCode.toLowerCase();
}

function submit() {
  const input = document.getElementById("userInput").value;
  const captchaInput = document.getElementById("captchaInput").value;
  const result = document.getElementById("result");

  if (!validateCaptcha(captchaInput)) {
    result.innerHTML = "رمز التحقق غير صحيح.";
    generateCaptcha();
    return;
  }

  const clean = sanitizeInput(input);
  const encrypted = encryptInput(clean);
  result.innerHTML = "نص معقم ومشفر:<br>" + encrypted;
}

window.onload = generateCaptcha;