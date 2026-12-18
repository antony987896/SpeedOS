"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const boot = document.getElementById("boot");
  const setup = document.getElementById("setup");
  const step = document.getElementById("step");
  const indicator = document.getElementById("step-indicator");

  if (!boot || !setup || !step || !indicator) return;

  const wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));
  let selectedDisk = "64 Go";
  let username = "";

  function showStep(number, total, html) {
    indicator.textContent = `ÉTAPE ${number} SUR ${total}`;
    step.innerHTML = html;
  }

  function showDiskStep() {
    showStep(2, 4, `
      <p class="eyebrow">EMPLACEMENT</p>
      <h2>Choisir un disque fictif</h2>
      <p class="notice">Ces disques sont des exemples visuels. Le simulateur ne détecte et ne modifie aucun stockage réel.</p>
      <div class="disk-list">
        <label class="disk-option"><input type="radio" name="disk" value="64 Go" checked><span><strong>Disque de démonstration 1</strong><small>64 Go • Espace fictif</small></span></label>
        <label class="disk-option"><input type="radio" name="disk" value="128 Go"><span><strong>Disque de démonstration 2</strong><small>128 Go • Espace fictif</small></span></label>
      </div>
      <button id="back" type="button">← Retour</button>
      <button id="install" class="primary" type="button">Installer dans la simulation →</button>
    `);
    document.getElementById("back").addEventListener("click", showWelcome);
    document.getElementById("install").addEventListener("click", () => {
      const choice = document.querySelector('input[name="disk"]:checked');
      selectedDisk = choice ? choice.value : "64 Go";
      runInstallation();
    });
  }

  function showWelcome() {
    showStep(1, 4, `
      <p class="eyebrow">BIENVENUE</p>
      <h1>Installer SpeedOS</h1>
      <p class="notice"><strong>Simulation uniquement.</strong> Aucun fichier ne sera supprimé et aucune modification ne sera apportée à votre véritable appareil. Les disques affichés sont fictifs.</p>
      <label for="language">Langue</label>
      <select id="language"><option value="fr">Français (Canada)</option><option value="en">English (Canada)</option></select>
      <label for="keyboard">Disposition du clavier</label>
      <select id="keyboard"><option>Canadien français</option><option>US</option></select>
      <button id="next" class="primary" type="button">Continuer →</button>
    `);
    document.getElementById("next").addEventListener("click", showDiskStep);
  }

  async function runInstallation() {
    showStep(3, 4, `
      <p class="eyebrow">INSTALLATION SIMULÉE</p>
      <h2>Installation de SpeedOS</h2>
      <p id="install-status">Préparation de la démonstration…</p>
      <div class="progress-track" role="progressbar" aria-label="Progression simulée" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div class="progress-fill" id="progress-fill"></div></div>
      <div class="progress-meta"><span id="progress-label">0 %</span><span>Disque fictif : ${selectedDisk}</span></div>
      <p class="notice">Aucune installation réelle n’est effectuée. Cette animation ne fait que simuler le processus.</p>
    `);

    const fill = document.getElementById("progress-fill");
    const label = document.getElementById("progress-label");
    const status = document.getElementById("install-status");
    const bar = document.querySelector('[role="progressbar"]');
    const messages = [[10,"Préparation des composants…"],[35,"Copie des fichiers fictifs…"],[62,"Configuration de l’environnement…"],[86,"Finalisation de la démonstration…"],[100,"Simulation terminée !"]];
    for (const [percent, message] of messages) {
      await wait(650);
      fill.style.width = percent + "%";
      label.textContent = percent + " %";
      status.textContent = message;
      bar.setAttribute("aria-valuenow", String(percent));
    }
    step.insertAdjacentHTML("beforeend", '<button id="reboot" class="primary" type="button">Redémarrer la simulation →</button>');
    document.getElementById("reboot").addEventListener("click", showProfileStep);
  }

  function showProfileStep() {
    showStep(4, 4, `
      <p class="eyebrow">BIENVENUE DANS SPEEDOS</p>
      <h2>Créer votre profil de démonstration</h2>
      <p>Choisissez un nom à afficher sur le bureau simulé. Il reste uniquement dans cette page.</p>
      <label for="username">Nom d’utilisateur</label>
      <input class="text-input" id="username" maxlength="24" autocomplete="off" placeholder="Ex. Alex">
      <label for="theme">Apparence</label>
      <select id="theme"><option value="dark">Mode sombre</option><option value="light">Mode clair</option></select>
      <button id="finish" class="primary" type="button">Terminer la configuration →</button>
    `);
    document.getElementById("finish").addEventListener("click", () => {
      const field = document.getElementById("username");
      username = field.value.trim() || "Utilisateur";
      showDesktop(document.getElementById("theme").value);
    });
  }

  function showDesktop(theme) {
    const safeName = escapeText(username);
    setup.classList.toggle("light-theme", theme === "light");
    indicator.textContent = "CONFIGURATION TERMINÉE";
    step.innerHTML = `
      <p class="eyebrow">TOUT EST PRÊT</p>
      <h2>Bienvenue sur SpeedOS, ${safeName} !</h2>
      <p>La démonstration de l’installation est terminée.</p>
      <div class="desktop-preview">
        <div class="desktop-logo">S</div>
        <h2>SpeedOS</h2>
        <p>Bureau de démonstration • Profil : ${safeName}</p>
        <p>Disque fictif sélectionné : ${selectedDisk}</p>
      </div>
      <p class="notice">Rappel : ceci est une simulation web. Aucun système d’exploitation n’a été installé sur votre appareil.</p>
      <button id="restart" class="primary" type="button">Recommencer la démonstration</button>
    `;
    document.getElementById("restart").addEventListener("click", () => {
      setup.classList.remove("light-theme");
      showWelcome();
    });
  }

  function escapeText(value) {
    return value.replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
  }

  window.setTimeout(() => {
    boot.classList.add("hidden");
    setup.classList.remove("hidden");
  }, 2200);

  showWelcome();
});