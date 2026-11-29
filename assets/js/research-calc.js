(() => {
  const fields = ['gas-volume','methane-fraction','methane-energy','electric-efficiency'].map(id => document.getElementById(id));
  const result = document.querySelector('[data-energy-result]');
  const equation = document.querySelector('[data-energy-equation]');
  if (fields.some(field => !field) || !result || !equation) return;
  const update = () => {
    const gas = Math.max(0, Number(fields[0].value) || 0);
    const methane = Math.min(100, Math.max(0, Number(fields[1].value) || 0));
    const energy = Math.max(0, Number(fields[2].value) || 0);
    const efficiency = Math.min(100, Math.max(0, Number(fields[3].value) || 0));
    const kwh = gas * methane / 100 * energy * efficiency / 100;
    result.textContent = kwh.toFixed(1);
    equation.textContent = `${gas} × ${(methane/100).toFixed(2)} × ${energy.toFixed(1)} × ${(efficiency/100).toFixed(2)} = ${kwh.toFixed(1)} kWh/day`;
  };
  fields.forEach(field => field.addEventListener('input', update));
})();
