document.addEventListener('DOMContentLoaded', () => {
  const planningBtn = document.getElementById('planningBtn');
  const researchBtn = document.getElementById('researchBtn');
  const homeBtn = document.getElementById('homeBtn');

  // 🔹 ESTE botón dice "Planning" pero tú quieres que abra el archivo que HOY tiene el contenido de planning
  // si ese contenido está en planning.html, deja planning.html
  if (planningBtn) {
    planningBtn.addEventListener('click', () => {
      window.location.href = 'planning.html';
    });
  }

  // 🔹 ESTE botón dice "Final Research Project"
  // pon aquí el archivo que HOY tiene ese contenido (por lo que dices, es investigacion.html)
  if (researchBtn) {
    researchBtn.addEventListener('click', () => {
      window.location.href = 'investigacion.html';
    });
  }

  if (homeBtn) {
    homeBtn.addEventListener('click', () => {
      window.location.href = 'index.html';
    });
  }
});