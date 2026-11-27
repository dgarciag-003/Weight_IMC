const form = document.getElementById('bmi-form');
const weightInput = document.getElementById('weight');
const heightInput = document.getElementById('height');
const error = document.getElementById('error');
const result = document.getElementById('result');

function classify(bmi) {
  if (bmi < 18.5) return { label: 'Peso bajo', title: 'Por debajo del rango de referencia', text: 'El resultado está por debajo del rango adulto de referencia. El IMC es solo una medida orientativa.', color: '#39799b', background: '#e5f1f7' };
  if (bmi < 25) return { label: 'Rango saludable', title: 'Dentro del rango adulto de referencia', text: 'Este valor está dentro del rango adulto de referencia. El IMC no representa por sí solo una evaluación completa de salud.', color: '#216942', background: '#dbeddf' };
  if (bmi < 30) return { label: 'Sobrepeso', title: 'Por encima del rango adulto de referencia', text: 'Este valor cae en el rango adulto de sobrepeso. Si tienes inquietudes, conversa con un profesional de salud.', color: '#8a741c', background: '#f4efda' };
  if (bmi < 35) return { label: 'Obesidad grado 1', title: 'Rango adulto de obesidad grado 1', text: 'Este valor corresponde al rango adulto de obesidad grado 1. Un profesional puede ofrecer una valoración personal.', color: '#a65e27', background: '#f8e9dc' };
  if (bmi < 40) return { label: 'Obesidad grado 2', title: 'Rango adulto de obesidad grado 2', text: 'Este valor corresponde al rango adulto de obesidad grado 2. Un profesional puede ofrecer una valoración personal.', color: '#a64a4a', background: '#f7e4e4' };
  return { label: 'Obesidad grado 3', title: 'Rango adulto de obesidad grado 3', text: 'Este valor corresponde al rango adulto de obesidad grado 3. Un profesional puede ofrecer una valoración personal.', color: '#9d3f48', background: '#f7e4e4' };
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const weight = Number(weightInput.value);
  const height = Number(heightInput.value);
  if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
    error.textContent = 'Escribe un peso y una altura mayores que cero para continuar.';
    error.hidden = false;
    result.hidden = true;
    return;
  }
  if (weight > 500 || height > 2.8) {
    error.textContent = 'Revisa las unidades: usa el peso en kg y la altura en metros (por ejemplo, 1.65).';
    error.hidden = false;
    result.hidden = true;
    return;
  }
  error.hidden = true;
  const bmi = weight / (height * height);
  const category = classify(bmi);
  document.getElementById('bmi-value').textContent = bmi.toFixed(1);
  document.getElementById('bmi-tag').textContent = category.label;
  document.getElementById('bmi-tag').style.color = category.color;
  document.getElementById('bmi-tag').style.background = category.background;
  document.getElementById('bmi-title').textContent = category.title;
  document.getElementById('bmi-description').textContent = category.text;
  result.hidden = false;
  result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
