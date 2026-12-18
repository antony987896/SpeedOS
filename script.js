"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const boot = document.getElementById("boot");
  const setup = document.getElementById("setup");
  const step = document.getElementById("step");
  const indicator = document.getElementById("step-indicator");
  if (!boot || !setup || !step || !indicator) return;

  const wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));
  let lang = "fr";
  let selectedDisk = "64 Go";
  let username = "";

  const words = {
    fr: {
      stage:n=>`ÉTAPE ${n} SUR 4`, welcome:"BIENVENUE", install:"Installer SpeedOS",
      warning:"<strong>Simulation uniquement.</strong> Aucun fichier ne sera supprimé et aucune modification ne sera apportée à votre véritable appareil. Les disques affichés sont fictifs.",
      language:"Langue", keyboard:"Disposition du clavier", fr:"Français (Canada)", en:"English (Canada)", ca:"Canadien français", us:"US", next:"Continuer →",
      location:"EMPLACEMENT", diskTitle:"Choisir un disque fictif", diskInfo:"Ces disques sont des exemples visuels. Le simulateur ne détecte et ne modifie aucun stockage réel.",
      disk1:"Disque de démonstration 1", disk2:"Disque de démonstration 2", fake:"Espace fictif", back:"← Retour", installDemo:"Installer dans la simulation →",
      progress:"INSTALLATION SIMULÉE", progressTitle:"Installation de SpeedOS", preparing:"Préparation de la démonstration…",
      statuses:["Préparation des composants…","Copie des fichiers fictifs…","Configuration de l’environnement…","Finalisation de la démonstration…","Simulation terminée !"],
      noInstall:"Aucune installation réelle n’est effectuée. Cette animation ne fait que simuler le processus.",
      reboot:"Redémarrer la simulation →", profile:"BIENVENUE DANS SPEEDOS", profileTitle:"Créer votre profil de démonstration",
      profileInfo:"Choisissez un nom à afficher sur le bureau simulé. Il reste uniquement dans cette page.",
      user:"Nom d’utilisateur", placeholder:"Ex. Alex", appearance:"Apparence", dark:"Mode sombre", light:"Mode clair", finish:"Terminer la configuration →",
      ready:"TOUT EST PRÊT", hello:"Bienvenue sur SpeedOS, ", done:"La démonstration de l’installation est terminée.",
      desktop:"Bureau de démonstration • Profil : ", diskSelected:"Disque fictif sélectionné : ",
      reminder:"Rappel : ceci est une simulation web. Aucun système d’exploitation n’a été installé sur votre appareil.",
      restart:"Recommencer la démonstration", userDefault:"Utilisateur", diskSize:"Go • Espace fictif"
    },
    en: {
      stage:n=>`STEP ${n} OF 4`, welcome:"WELCOME", install:"Install SpeedOS",
      warning:"<strong>Simulation only.</strong> No files will be deleted and no changes will be made to your actual device. The disks shown are fictional.",
      language:"Language", keyboard:"Keyboard layout", fr:"French (Canada)", en:"English (Canada)", ca:"Canadian French", us:"US", next:"Continue →",
      location:"LOCATION", diskTitle:"Choose a fictional disk", diskInfo:"These disks are visual examples only. The simulator does not detect or modify any real storage.",
      disk1:"Demo disk 1", disk2:"Demo disk 2", fake:"Fictional space", back:"← Back", installDemo:"Install in simulation →",
      progress:"SIMULATED INSTALLATION", progressTitle:"Installing SpeedOS", preparing:"Preparing the demo…",
      statuses:["Preparing components…","Copying fictional files…","Configuring the environment…","Finishing the demo…","Simulation complete!"],
      noInstall:"No real installation is taking place. This animation only simulates the process.",
      reboot:"Restart simulation →", profile:"WELCOME TO SPEEDOS", profileTitle:"Create your demo profile",
      profileInfo:"Choose a name to display on the simulated desktop. It stays on this page only.",
      user:"Username", placeholder:"e.g. Alex", appearance:"Appearance", dark:"Dark mode", light:"Light mode", finish:"Finish setup →",
      ready:"ALL SET", hello:"Welcome to SpeedOS, ", done:"The installation demonstration is complete.",
      desktop:"Demo desktop • Profile: ", diskSelected:"Fictional disk selected: ",
      reminder:"Reminder: this is a web simulation. No operating system was installed on your device.",
      restart:"Restart the demonstration", userDefault:"User", diskSize:"GB • Fictional space"
    }
  };
  const t = (key) => words[lang][key];
  const stage = (n) => { indicator.textContent = t("stage")(n); };
  const show = (n, html) => { stage(n); step.innerHTML = html; };

  function welcome() {
    show(1, `
      <p class="eyebrow">${t("welcome")}</p><h1>${t("install")}</h1>
      <p class="notice">${t("warning")}</p>
      <label>${t("language")}</label>
      <div class="language-switch" role="group" aria-label="Choose language">
        <button type="button" class="language-button ${lang==="fr"?"active":""}" data-language="fr" aria-pressed="${lang==="fr"}">Français</button>
        <button type="button" class="language-button ${lang==="en"?"active":""}" data-language="en" aria-pressed="${lang==="en"}">English</button>
      </div>
      <label for="keyboard">${t("keyboard")}</label>
      <select id="keyboard"><option>${t("ca")}</option><option>US</option></select>
      <button id="next" class="primary" type="button">${t("next")}</button>
    `);
    step.querySelectorAll("[data-language]").forEach(button => {
      button.addEventListener("click", () => {
        const nextLanguage = button.getAttribute("data-language");
        if (nextLanguage !== "fr" && nextLanguage !== "en") return;
        lang = nextLanguage;
        document.documentElement.lang = lang;
        welcome();
      });
    });
    document.getElementById("next").addEventListener("click", disks);
  }

  function disks() {
    show(2, `
      <p class="eyebrow">${t("location")}</p><h2>${t("diskTitle")}</h2>
      <p class="notice">${t("diskInfo")}</p>
      <div class="disk-list">
        <label class="disk-option"><input type="radio" name="disk" value="64" ${selectedDisk==="64 Go"?"checked":""}><span><strong>${t("disk1")}</strong><small>64 ${t("diskSize")}</small></span></label>
        <label class="disk-option"><input type="radio" name="disk" value="128" ${selectedDisk==="128 Go"?"checked":""}><span><strong>${t("disk2")}</strong><small>128 ${t("diskSize")}</small></span></label>
      </div>
      <button id="back" type="button">${t("back")}</button>
      <button id="install" class="primary" type="button">${t("installDemo")}</button>
    `);
    document.getElementById("back").addEventListener("click", welcome);
    document.getElementById("install").addEventListener("click", () => {
      const selected = document.querySelector('input[name="disk"]:checked');
      selectedDisk = (selected?.value || "64") + " " + (lang==="en"?"GB":"Go");
      installation();
    });
  }

  async function installation() {
    show(3, `
      <p class="eyebrow">${t("progress")}</p><h2>${t("progressTitle")}</h2>
      <p id="install-status">${t("preparing")}</p>
      <div class="progress-track" role="progressbar" aria-label="Progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div class="progress-fill" id="progress-fill"></div></div>
      <div class="progress-meta"><span id="progress-label">0 %</span><span>${t("diskSelected")}${selectedDisk}</span></div>
      <p class="notice">${t("noInstall")}</p>
    `);
    const fill=document.getElementById("progress-fill"), label=document.getElementById("progress-label");
    const status=document.getElementById("install-status"), bar=document.querySelector('[role="progressbar"]');
    const percentages=[10,35,62,86,100];
    for(let i=0;i<percentages.length;i++){
      await wait(600);
      fill.style.width=percentages[i]+"%"; label.textContent=percentages[i]+" %";
      status.textContent=t("statuses")[i]; bar.setAttribute("aria-valuenow",String(percentages[i]));
    }
    step.insertAdjacentHTML("beforeend", `<button id="reboot" class="primary" type="button">${t("reboot")}</button>`);
    document.getElementById("reboot").addEventListener("click", profile);
  }

  function profile() {
    show(4, `
      <p class="eyebrow">${t("profile")}</p><h2>${t("profileTitle")}</h2><p>${t("profileInfo")}</p>
      <label for="username">${t("user")}</label>
      <input class="text-input" id="username" maxlength="24" autocomplete="off" placeholder="${t("placeholder")}">
      <label for="theme">${t("appearance")}</label>
      <select id="theme"><option value="dark">${t("dark")}</option><option value="light">${t("light")}</option></select>
      <button id="finish" class="primary" type="button">${t("finish")}</button>
    `);
    document.getElementById("finish").addEventListener("click", () => {
      username=document.getElementById("username").value.trim() || t("userDefault");
      desktop(document.getElementById("theme").value);
    });
  }

  function escapeText(value) {
    return value.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  }

  function desktop(theme) {
    setup.classList.toggle("light-theme",theme==="light");
    indicator.textContent=lang==="en"?"SETUP COMPLETE":"CONFIGURATION TERMINÉE";
    const safe=escapeText(username);
    step.innerHTML=`
      <p class="eyebrow">${t("ready")}</p><h2>${t("hello")}${safe}!</h2><p>${t("done")}</p>
      <div class="desktop-preview"><div class="desktop-logo">S</div><h2>SpeedOS</h2>
      <p>${t("desktop")}${safe}</p><p>${t("diskSelected")}${selectedDisk}</p></div>
      <p class="notice">${t("reminder")}</p>
      <button id="restart" class="primary" type="button">${t("restart")}</button>
    `;
    document.getElementById("restart").addEventListener("click",()=>{setup.classList.remove("light-theme");welcome();});
  }

  window.setTimeout(()=>{boot.classList.add("hidden");setup.classList.remove("hidden");},2200);
  welcome();
});