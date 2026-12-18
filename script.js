"use strict";
document.addEventListener("DOMContentLoaded",()=>{
 const $=id=>document.getElementById(id);
 const boot=$("boot"),setup=$("setup"),step=$("step"),indicator=$("step-indicator");
 if(!boot||!setup||!step||!indicator)return;
 const wait=ms=>new Promise(r=>setTimeout(r,ms));
 let lang="fr",disk="64",username="User",theme="dark";
 const T={
 fr:{
  boot:"Préparation du programme d’installation…",header:"Assistant d’installation",tag:"DÉMO WEB",footer:"Simulateur non destructif • Aucun disque réel",
  stage:n=>`ÉTAPE ${n} SUR 4`,welcome:"BIENVENUE",install:"Installer SpeedOS",warning:"<strong>Simulation uniquement.</strong> Aucun fichier ne sera supprimé et aucune modification ne sera apportée à votre véritable appareil. Les disques affichés sont fictifs.",
  language:"Langue",keyboard:"Disposition du clavier",ca:"Canadien français",next:"Continuer →",location:"EMPLACEMENT",diskTitle:"Choisir un disque fictif",diskInfo:"Ces disques sont des exemples visuels. Le simulateur ne détecte et ne modifie aucun stockage réel.",disk1:"Disque de démonstration 1",disk2:"Disque de démonstration 2",diskSize:"Go • Espace fictif",back:"← Retour",installDemo:"Installer dans la simulation →",
  progress:"INSTALLATION SIMULÉE",progressTitle:"Installation de SpeedOS",preparing:"Préparation de la démonstration…",statuses:["Préparation des composants…","Copie des fichiers fictifs…","Configuration de l’environnement…","Finalisation de la démonstration…","Simulation terminée !"],noInstall:"Aucune installation réelle n’est effectuée. Cette animation ne fait que simuler le processus.",reboot:"Redémarrer la simulation →",
  profile:"BIENVENUE DANS SPEEDOS",profileTitle:"Créer votre profil",profileInfo:"Choisissez un nom à afficher sur le bureau.",user:"Nom d’utilisateur",placeholder:"Ex. Alex",appearance:"Apparence",dark:"Mode sombre",light:"Mode clair",finish:"Démarrer SpeedOS →",ready:"BIENVENUE SUR SPEEDOS",
  desktop:"Bureau",start:"Démarrer",files:"Fichiers",settings:"Paramètres",browser:"Navigateur",about:"À propos",welcomeUser:"Bonjour",search:"Rechercher des applications…",system:"Système",personalize:"Personnalisation",languageSetting:"Langue",aboutText:"SpeedOS est une expérience de bureau simulée dans le navigateur.",filesText:"Votre espace de fichiers de démonstration est vide.",browserText:"Bienvenue dans le navigateur de démonstration SpeedOS.",close:"Fermer",restart:"Redémarrer la démo",shutdown:"Éteindre la démo",desktopTip:"Double-cliquez sur une icône pour ouvrir une application.",fake:"Démo uniquement — aucun fichier réel n’est accessible."
 },
 en:{
  boot:"Preparing the setup program…",header:"Setup assistant",tag:"WEB DEMO",footer:"Non-destructive simulator • No real disks",
  stage:n=>`STEP ${n} OF 4`,welcome:"WELCOME",install:"Install SpeedOS",warning:"<strong>Simulation only.</strong> No files will be deleted and no changes will be made to your actual device. The disks shown are fictional.",
  language:"Language",keyboard:"Keyboard layout",ca:"Canadian French",next:"Continue →",location:"LOCATION",diskTitle:"Choose a fictional disk",diskInfo:"These disks are visual examples only. The simulator does not detect or modify any real storage.",disk1:"Demo disk 1",disk2:"Demo disk 2",diskSize:"GB • Fictional space",back:"← Back",installDemo:"Install in simulation →",
  progress:"SIMULATED INSTALLATION",progressTitle:"Installing SpeedOS",preparing:"Preparing the demo…",statuses:["Preparing components…","Copying fictional files…","Configuring the environment…","Finishing the demo…","Simulation complete!"],noInstall:"No real installation is taking place. This animation only simulates the process.",reboot:"Restart simulation →",
  profile:"WELCOME TO SPEEDOS",profileTitle:"Create your profile",profileInfo:"Choose a name to display on the desktop.",user:"Username",placeholder:"e.g. Alex",appearance:"Appearance",dark:"Dark mode",light:"Light mode",finish:"Start SpeedOS →",ready:"WELCOME TO SPEEDOS",
  desktop:"Desktop",start:"Start",files:"Files",settings:"Settings",browser:"Browser",about:"About",welcomeUser:"Hello",search:"Search apps…",system:"System",personalize:"Personalization",languageSetting:"Language",aboutText:"SpeedOS is a simulated desktop experience running in your browser.",filesText:"Your demo file space is empty.",browserText:"Welcome to the SpeedOS demo browser.",close:"Close",restart:"Restart demo",shutdown:"Shut down demo",desktopTip:"Double-click an icon to open an app.",fake:"Demo only — no real files are accessible."
 }};
 const t=k=>T[lang][k], stage=n=>indicator.textContent=t("stage")(n);
 function chrome(){document.documentElement.lang=lang;$("boot-message").textContent=t("boot");$("header-title").textContent="SpeedOS Setup";$("header-subtitle").textContent=t("header");$("header-tag").textContent=t("tag");$("footer-note").textContent=t("footer");}
 function show(n,markup){stage(n);step.innerHTML=markup;}
 function welcome(){
  chrome();show(1,`<p class="eyebrow">${t("welcome")}</p><h1>${t("install")}</h1><p class="notice">${t("warning")}</p>
  <label>${t("language")}</label><div class="language-switch"><button class="language-button ${lang==="fr"?"active":""}" data-lang="fr" type="button">Français</button><button class="language-button ${lang==="en"?"active":""}" data-lang="en" type="button">English</button></div>
  <label for="keyboard">${t("keyboard")}</label><select id="keyboard"><option>${t("ca")}</option><option>US</option></select><button id="next" class="primary" type="button">${t("next")}</button>`);
  step.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",()=>{lang=b.dataset.lang==="en"?"en":"fr";welcome();}));
  $("next").addEventListener("click",disks);
 }
 function disks(){
  show(2,`<p class="eyebrow">${t("location")}</p><h2>${t("diskTitle")}</h2><p class="notice">${t("diskInfo")}</p><div class="disk-list">
  <label class="disk-option"><input type="radio" name="disk" value="64" ${disk==="64"?"checked":""}><span><strong>${t("disk1")}</strong><small>64 ${t("diskSize")}</small></span></label>
  <label class="disk-option"><input type="radio" name="disk" value="128" ${disk==="128"?"checked":""}><span><strong>${t("disk2")}</strong><small>128 ${t("diskSize")}</small></span></label></div>
  <button id="back" type="button">${t("back")}</button><button id="install" class="primary" type="button">${t("installDemo")}</button>`);
  $("back").onclick=welcome;$("install").onclick=()=>{disk=document.querySelector('input[name="disk"]:checked')?.value||"64";installation();};
 }
 async function installation(){
  show(3,`<p class="eyebrow">${t("progress")}</p><h2>${t("progressTitle")}</h2><p id="status">${t("preparing")}</p><div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div class="progress-fill" id="fill"></div></div><div class="progress-meta"><span id="pct">0%</span><span>${lang==="en"?"Demo disk":"Disque fictif"} ${disk} GB</span></div><p class="notice">${t("noInstall")}</p>`);
  const p=[10,35,62,86,100];for(let i=0;i<p.length;i++){await wait(550);$("fill").style.width=p[i]+"%";$("pct").textContent=p[i]+"%";$("status").textContent=t("statuses")[i];document.querySelector('[role="progressbar"]').setAttribute("aria-valuenow",p[i]);}
  step.insertAdjacentHTML("beforeend",`<button id="reboot" class="primary" type="button">${t("reboot")}</button>`);$("reboot").onclick=profile;
 }
 function profile(){
  show(4,`<p class="eyebrow">${t("profile")}</p><h2>${t("profileTitle")}</h2><p>${t("profileInfo")}</p><label for="username">${t("user")}</label><input id="username" class="text-input" maxlength="24" placeholder="${t("placeholder")}"><label for="theme">${t("appearance")}</label><select id="theme"><option value="dark">${t("dark")}</option><option value="light">${t("light")}</option></select><button id="finish" class="primary" type="button">${t("finish")}</button>`);
  $("finish").onclick=()=>{username=$("username").value.trim()|| (lang==="en"?"User":"Utilisateur");theme=$("theme").value;desktop();};
 }
 function esc(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
 function desktop(){
  setup.querySelector("#desktop-area")?.remove();
  document.body.classList.add("desktop-running");setup.classList.add("desktop-mode");applyTheme(theme);
  $("header-title").textContent="SpeedOS";$("header-subtitle").textContent=t("desktop");$("header-tag").textContent="";setup.querySelector("header").style.display="none";$("footer").style.display="none";
  $("content")?.remove();
  const area=document.createElement("div");area.id="desktop-area";area.className="desktop-area";
  area.innerHTML=`<div class="desktop-icons">
   <button class="desktop-icon" data-app="files"><span>📁</span><small>${t("files")}</small></button>
   <button class="desktop-icon" data-app="browser"><span>🌐</span><small>${t("browser")}</small></button>
   <button class="desktop-icon" data-app="settings"><span>⚙️</span><small>${t("settings")}</small></button>
   <button class="desktop-icon" data-app="about"><span>ⓘ</span><small>${t("about")}</small></button>
  </div><div id="app-windows"></div>
  <div class="start-menu hidden" id="start-menu"><div class="start-user">👤 <span>${esc(username)}</span></div><input class="start-search" placeholder="${t("search")}" aria-label="${t("search")}"><div class="start-apps">
  <button data-open="files">📁 ${t("files")}</button><button data-open="browser">🌐 ${t("browser")}</button><button data-open="settings">⚙️ ${t("settings")}</button><button data-open="about">ⓘ ${t("about")}</button></div><button id="power-demo">⏻ ${t("shutdown")}</button></div>
  <nav class="taskbar"><button id="start-button" class="start-button" aria-label="${t("start")}">⊞</button><span class="task-user">${esc(username)}</span><span class="task-clock" id="clock"></span></nav>`;
  setup.appendChild(area);
  area.querySelectorAll("[data-app]").forEach(b=>b.addEventListener("click",()=>openApp(b.dataset.app)));
  area.querySelectorAll("[data-open]").forEach(b=>b.addEventListener("click",()=>{openApp(b.dataset.open);$("start-menu").classList.add("hidden");}));
  $("start-button").onclick=()=>$("start-menu").classList.toggle("hidden");
  $("power-demo").onclick=()=>{area.remove();document.body.classList.remove("desktop-running");setup.classList.remove("desktop-mode","light-theme");setup.querySelector("header").style.display="";document.documentElement.style.colorScheme="dark";$("footer").style.display="";welcome();};
  const clock=()=>{$("clock").textContent=new Intl.DateTimeFormat(lang==="en"?"en-CA":"fr-CA",{hour:"2-digit",minute:"2-digit"}).format(new Date());};clock();
  openApp("about");
 }
 function applyTheme(mode){
  theme=mode==="light"?"light":"dark";
  setup.classList.toggle("light-theme",theme==="light");
  document.documentElement.style.colorScheme=theme;
 }
 function openApp(app){
  const titles={files:t("files"),browser:t("browser"),settings:t("settings"),about:t("about")};
  const contents={
   files:`<div class="app-message">📁<h3>${t("files")}</h3><p>${t("filesText")}</p><small>${t("fake")}</small></div>`,
   browser:`<div class="app-message">🌐<h3>${t("browser")}</h3><p>${t("browserText")}</p><div class="fake-address">https://speedos.local/demo</div><small>${t("fake")}</small></div>`,
   settings:`<div class="app-message">⚙️<h3>${t("settings")}</h3><p>${t("personalize")}</p><button data-theme="dark">${t("dark")}</button><button data-theme="light">${t("light")}</button><p>${t("language")}</p><button data-setlang="fr">Français</button><button data-setlang="en">English</button></div>`,
   about:`<div class="app-message"><div class="about-mark">S</div><h3>SpeedOS</h3><p>${t("aboutText")}</p><small>SpeedOS Web Demo • ${t("fake")}</small></div>`
  };
  const windows=$("app-windows");windows.querySelectorAll(".app-window").forEach(w=>w.remove());
  const win=document.createElement("section");win.className="app-window";win.innerHTML=`<div class="window-title"><strong>${titles[app]}</strong><button class="window-close" aria-label="${t("close")}">×</button></div><div class="window-body">${contents[app]}</div>`;
  windows.appendChild(win);win.querySelector(".window-close").onclick=()=>win.remove();
  win.querySelectorAll("[data-theme]").forEach(b=>b.onclick=()=>{theme=b.dataset.theme==="light"?"light":"dark";applyTheme(theme);});
  win.querySelectorAll("[data-setlang]").forEach(b=>b.onclick=()=>{lang=b.dataset.setlang==="en"?"en":"fr";desktop();});
 }
 window.setTimeout(()=>{boot.classList.add("hidden");setup.classList.remove("hidden");},1800);
 chrome();welcome();
});