const categorySelect = document.getElementById("category");
const inputValue = document.getElementById("input-value");
const fromUnitSelect = document.getElementById("from-unit");
const toUnitSelect = document.getElementById("to-unit");
const swapBtn = document.getElementById("swap-btn");
const errorMessage = document.getElementById("error-message");
const resultOutput = document.getElementById("result-output");

const unitsData = {
  length: { units: { m: { name: "Mètre (m)", factor: 1 }, km: { name: "Kilomètre (km)", factor: 1000 }, cm: { name: "Centimètre (cm)", factor: 0.01 }, mm: { name: "Millimètre (mm)", factor: 0.001 }, mi: { name: "Mile (mi)", factor: 1609.344 } } },
  mass: { units: { kg: { name: "Kilogramme (kg)", factor: 1 }, g: { name: "Gramme (g)", factor: 0.001 }, mg: { name: "Milligramme (mg)", factor: 0.000001 }, t: { name: "Tonne (t)", factor: 1000 }, lb: { name: "Livre (lb)", factor: 0.45359237 } } },
  temperature: { units: { C: { name: "Celsius (°C)" }, F: { name: "Fahrenheit (°F)" }, K: { name: "Kelvin (K)" } } },
  currency: { units: { TND: { name: "Dinar tunisien (TND)", factor: 1 }, EUR: { name: "Euro (EUR)", factor: 3.35 }, USD: { name: "Dollar US (USD)", factor: 3.10 }, GBP: { name: "Livre sterling (GBP)", factor: 3.92 } } },
};

function populateUnits() {
  const units = unitsData[categorySelect.value].units;
  const keys = Object.keys(units);
  fromUnitSelect.innerHTML = ""; toUnitSelect.innerHTML = "";
  keys.forEach((key) => {
    const o1 = document.createElement("option"); o1.value = key; o1.textContent = units[key].name; fromUnitSelect.appendChild(o1);
    const o2 = document.createElement("option"); o2.value = key; o2.textContent = units[key].name; toUnitSelect.appendChild(o2);
  });
  if (keys.length > 1) toUnitSelect.selectedIndex = 1;
  convert();
}
function convertTemperature(value, from, to) {
  if (from === to) return value;
  let c = value;
  if (from === "F") c = (value - 32) * (5 / 9);
  if (from === "K") c = value - 273.15;
  if (to === "C") return c;
  if (to === "F") return c * (9 / 5) + 32;
  return c + 273.15;
}
function convert() {
  const raw = inputValue.value.trim();
  if (raw === "") { errorMessage.textContent = "Veuillez entrer une valeur à convertir."; resultOutput.textContent = "—"; return; }
  const value = Number(raw);
  if (Number.isNaN(value)) { errorMessage.textContent = "La valeur saisie n'est pas un nombre valide."; resultOutput.textContent = "—"; return; }
  errorMessage.textContent = "";
  const category = categorySelect.value, from = fromUnitSelect.value, to = toUnitSelect.value;
  let result;
  if (category === "temperature") result = convertTemperature(value, from, to);
  else { const u = unitsData[category].units; result = (value * u[from].factor) / u[to].factor; }
  const rounded = Number(result.toFixed(4)).toLocaleString("fr-FR", { maximumFractionDigits: 4 });
  resultOutput.textContent = `${value} ${from} = ${rounded} ${to}`;
}
function swapUnits() { const t = fromUnitSelect.value; fromUnitSelect.value = toUnitSelect.value; toUnitSelect.value = t; convert(); }
categorySelect.addEventListener("change", populateUnits);
inputValue.addEventListener("input", convert);
fromUnitSelect.addEventListener("change", convert);
toUnitSelect.addEventListener("change", convert);
swapBtn.addEventListener("click", swapUnits);
populateUnits();
