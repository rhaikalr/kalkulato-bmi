function calculateBMI() {
  const weight = parseFloat(document.getElementById("weight").value);
  const height = parseFloat(document.getElementById("height").value) / 100;
  const resultDiv = document.getElementById("result");

  if (!weight || !height || weight <= 0 || height <= 0) {
    resultDiv.innerHTML = "❌ Mohon isi berat dan tinggi badan dengan benar.";
    resultDiv.classList.remove("hidden");
    resultDiv.classList.add("show");
    return;
  }

  const bmi = (weight / (height * height)).toFixed(1);
  let category = "";
  let color = "#333";

  if (bmi < 18.5) {
    category = "Kurus (Underweight)";
    color = "#60a5fa";
  } else if (bmi < 25) {
    category = "Normal (Ideal)";
    color = "#34d399";
  } else if (bmi < 30) {
    category = "Kelebihan Berat Badan (Overweight)";
    color = "#fbbf24";
  } else {
    category = "Obesitas (Obese)";
    color = "#f87171";
  }

  resultDiv.innerHTML = `
    <p>BMI Anda: <strong style="color:${color}">${bmi}</strong></p>
    <p>Kategori: <strong style="color:${color}">${category}</strong></p>
  `;
  resultDiv.classList.remove("hidden");
  resultDiv.classList.add("show");
}

// 🌗 Theme Toggle
const toggle = document.getElementById("switch");
const body = document.body;

if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark");
  toggle.checked = true;
}

toggle.addEventListener("change", () => {
  body.classList.toggle("dark");
  localStorage.setItem("theme", body.classList.contains("dark") ? "dark" : "light");
});
