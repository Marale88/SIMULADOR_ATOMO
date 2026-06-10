const shellNames = ["K", "L", "M", "N", "O", "P", "Q"];

const elements = [
  {
    nome: "Hidrogênio", simbolo: "H", numeroAtomico: 1, massa: 1.0, protons: 1, neutrons: 0, eletrons: 1,
    camadas: [1], camadaValencia: "K", eletronsValencia: 1, tipo: "Ametal",
    tendencia: "Compartilhar ou perder 1 elétron", condutividade: "Baixa",
    explicacao: "O hidrogênio é simples e costuma compartilhar elétrons em ligações covalentes, como na água."
  },
  {
    nome: "Hélio", simbolo: "He", numeroAtomico: 2, massa: 4.0, protons: 2, neutrons: 2, eletrons: 2,
    camadas: [2], camadaValencia: "K", eletronsValencia: 2, tipo: "Gás nobre",
    tendencia: "Quase não reagir", condutividade: "Muito baixa",
    explicacao: "O hélio já tem a primeira camada completa, por isso é muito pouco reativo."
  },
  {
    nome: "Carbono", simbolo: "C", numeroAtomico: 6, massa: 12.0, protons: 6, neutrons: 6, eletrons: 6,
    camadas: [2, 4], camadaValencia: "L", eletronsValencia: 4, tipo: "Ametal",
    tendencia: "Compartilhar elétrons", condutividade: "Baixa",
    explicacao: "O carbono faz muitas ligações covalentes porque possui quatro elétrons de valência."
  },
  {
    nome: "Oxigênio", simbolo: "O", numeroAtomico: 8, massa: 16.0, protons: 8, neutrons: 8, eletrons: 8,
    camadas: [2, 6], camadaValencia: "L", eletronsValencia: 6, tipo: "Ametal",
    tendencia: "Ganhar ou compartilhar elétrons", condutividade: "Baixa",
    explicacao: "O oxigênio tende a completar sua camada de valência ganhando ou compartilhando elétrons."
  },
  {
    nome: "Sódio", simbolo: "Na", numeroAtomico: 11, massa: 23.0, protons: 11, neutrons: 12, eletrons: 11,
    camadas: [2, 8, 1], camadaValencia: "M", eletronsValencia: 1, tipo: "Metal",
    tendencia: "Perder 1 elétron", condutividade: "Alta",
    explicacao: "O sódio é metal e perde facilmente seu elétron de valência, formando Na+."
  },
  {
    nome: "Cloro", simbolo: "Cl", numeroAtomico: 17, massa: 35.5, protons: 17, neutrons: 18, eletrons: 17,
    camadas: [2, 8, 7], camadaValencia: "M", eletronsValencia: 7, tipo: "Ametal",
    tendencia: "Ganhar 1 elétron", condutividade: "Baixa",
    explicacao: "O cloro tende a ganhar um elétron para completar a camada de valência, formando Cl-."
  },
  {
    nome: "Ferro", simbolo: "Fe", numeroAtomico: 26, massa: 55.8, protons: 26, neutrons: 30, eletrons: 26,
    camadas: [2, 8, 14, 2], camadaValencia: "N", eletronsValencia: 2, tipo: "Metal",
    tendencia: "Perder elétrons / formar elétrons deslocalizados", condutividade: "Alta",
    explicacao: "O ferro conduz eletricidade porque a ligação metálica permite elétrons móveis no sólido."
  },
  {
    nome: "Cobre", simbolo: "Cu", numeroAtomico: 29, massa: 63.5, protons: 29, neutrons: 35, eletrons: 29,
    camadas: [2, 8, 18, 1], camadaValencia: "N", eletronsValencia: 1, tipo: "Metal",
    tendencia: "Perder elétrons / formar elétrons deslocalizados", condutividade: "Alta",
    explicacao: "O cobre conduz bem porque possui elétrons relativamente livres em sua estrutura metálica."
  },
  {
    nome: "Alumínio", simbolo: "Al", numeroAtomico: 13, massa: 27.0, protons: 13, neutrons: 14, eletrons: 13,
    camadas: [2, 8, 3], camadaValencia: "M", eletronsValencia: 3, tipo: "Metal",
    tendencia: "Perder 3 elétrons", condutividade: "Alta",
    explicacao: "O alumínio tende a perder elétrons de valência e também conduz eletricidade no estado metálico."
  },
  {
    nome: "Neônio", simbolo: "Ne", numeroAtomico: 10, massa: 20.2, protons: 10, neutrons: 10, eletrons: 10,
    camadas: [2, 8], camadaValencia: "L", eletronsValencia: 8, tipo: "Gás nobre",
    tendencia: "Quase não reagir", condutividade: "Muito baixa",
    explicacao: "O neônio tem a camada de valência completa e por isso é pouco reativo."
  }
];

const whatText = {
  atom: "Você está vendo o núcleo com prótons e nêutrons. Ao redor, os elétrons estão distribuídos em camadas. A última camada ocupada é chamada de camada de valência.",
  ionic: "Você está vendo uma transferência de elétron. O sódio perde elétron e fica positivo. O cloro ganha elétron e fica negativo. A atração entre cargas opostas forma a ligação.",
  covalent: "Você está vendo átomos compartilhando elétrons. Em vez de um átomo entregar totalmente o elétron, os elétrons passam a fazer parte da ligação entre os átomos.",
  metallic: "Você está vendo elétrons deslocalizados. Eles não pertencem a um único átomo e podem circular pela rede metálica.",
  thermo: "Você está vendo partículas em movimento. Em sólidos elas vibram, em líquidos elas deslizam, e em gases elas se movimentam livremente."
};

let currentElement = elements[0];
let electronOffset = 0;
let showLabels = false;
let activeBond = "ionic";
let activePhysics = "electrostatic";
let temp = 45;

const $ = (selector) => document.querySelector(selector);

function init() {
  const select = $("#elementSelect");
  elements.forEach((element, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = `${element.nome} (${element.simbolo})`;
    select.appendChild(option);
  });

  select.addEventListener("change", () => {
    currentElement = elements[Number(select.value)];
    electronOffset = 0;
    updateAll();
  });

  $("#toggleLabels").addEventListener("click", () => {
    showLabels = !showLabels;
    $("#toggleLabels").textContent = showLabels ? "Ocultar rótulos" : "Mostrar rótulos";
    drawAtom();
  });

  $("#loseElectron").addEventListener("click", () => {
    electronOffset = Math.max(electronOffset - 1, -3);
    updateAll();
  });

  $("#gainElectron").addEventListener("click", () => {
    electronOffset = Math.min(electronOffset + 1, 3);
    updateAll();
  });

  $("#resetIon").addEventListener("click", () => {
    electronOffset = 0;
    updateAll();
  });

  document.querySelectorAll("[data-bond]").forEach((button) => {
    button.addEventListener("click", () => {
      activeBond = button.dataset.bond;
      setActive("[data-bond]", button);
      renderBond();
    });
  });

  document.querySelectorAll("[data-physics]").forEach((button) => {
    button.addEventListener("click", () => {
      activePhysics = button.dataset.physics;
      setActive("[data-physics]", button);
      renderPhysics();
    });
  });

  updateAll();
  renderBond();
  renderPhysics();
}

function setActive(selector, activeButton) {
  document.querySelectorAll(selector).forEach((button) => button.classList.remove("active"));
  activeButton.classList.add("active");
}

function updateAll() {
  $("#atomSubtitle").textContent = `${currentElement.nome}: ${currentElement.tipo}, ${currentElement.eletronsValencia} elétron(s) de valência`;
  drawAtom();
  renderInfo();
  renderIonStatus();
  $("#whatSeeing").textContent = whatText.atom;
}

function buildIonShells(element, offset) {
  const capacities = [2, 8, 18, 32, 32, 18, 8];
  const shells = element.camadas.slice();

  if (offset < 0) {
    let toRemove = Math.abs(offset);
    for (let i = shells.length - 1; i >= 0 && toRemove > 0; i--) {
      const removed = Math.min(shells[i], toRemove);
      shells[i] -= removed;
      toRemove -= removed;
    }
  }

  if (offset > 0) {
    let toAdd = offset;
    let i = Math.max(0, shells.length - 1);
    while (toAdd > 0 && i < capacities.length) {
      const room = capacities[i] - (shells[i] || 0);
      if (room > 0) {
        const added = Math.min(room, toAdd);
        shells[i] = (shells[i] || 0) + added;
        toAdd -= added;
      }
      if (toAdd > 0) i++;
    }
  }

  return shells;
}

function drawAtom() {
  const stage = $("#atomStage");
  stage.innerHTML = "";
  const rect = stage.getBoundingClientRect();
  const width = rect.width || 600;
  const height = rect.height || 500;
  const centerX = width / 2;
  const centerY = height / 2;
  const shells = buildIonShells(currentElement, electronOffset);
  const valenceIndex = Math.max(0, lastOccupiedShell(shells));
  const maxRadius = Math.min(width, height) * 0.42;
  const step = maxRadius / Math.max(7, shells.length);

  shellNames.forEach((name, index) => {
    const radius = step * (index + 1);
    const shell = document.createElement("div");
    shell.className = `shell ${index === valenceIndex ? "valence" : ""}`;
    shell.style.width = `${radius * 2}px`;
    shell.style.height = `${radius * 2}px`;
    stage.appendChild(shell);

    const label = document.createElement("div");
    label.className = "shell-label";
    label.textContent = index === valenceIndex ? `${name} valência` : name;
    label.style.left = `${centerX + radius - 16}px`;
    label.style.top = `${centerY - 12}px`;
    stage.appendChild(label);
  });

  const nucleus = document.createElement("div");
  nucleus.className = "nucleus";
  stage.appendChild(nucleus);

  drawNucleusParticles(stage);
  drawElectrons(stage, shells, centerX, centerY, step, valenceIndex);

  if (showLabels) {
    addLabel(stage, "núcleo", centerX - 28, centerY + 66);
    addLabel(stage, "próton +", centerX - 112, centerY - 56);
    addLabel(stage, "nêutron 0", centerX + 52, centerY - 58);
    addLabel(stage, "elétron -", centerX + step * (valenceIndex + 1) - 34, centerY - 48);
    addLabel(stage, "camada de valência", centerX - 90, centerY - step * (valenceIndex + 1) - 24);
    addLabel(stage, "elétrons de valência", centerX + 12, centerY - step * (valenceIndex + 1) - 52);
  }
}

function drawNucleusParticles(stage) {
  const visibleParticles = Math.min(18, currentElement.protons + currentElement.neutrons);
  for (let i = 0; i < visibleParticles; i++) {
    const isProton = i % 2 === 0;
    const angle = (Math.PI * 2 * i) / visibleParticles;
    const radius = 12 + (i % 3) * 11;
    const particle = document.createElement("div");
    particle.className = `particle ${isProton ? "proton" : "neutron"}`;
    particle.textContent = isProton ? "+" : "0";
    particle.style.left = `calc(50% + ${Math.cos(angle) * radius - 12}px)`;
    particle.style.top = `calc(50% + ${Math.sin(angle) * radius - 12}px)`;
    stage.appendChild(particle);
  }
}

function lastOccupiedShell(shells) {
  for (let i = shells.length - 1; i >= 0; i--) {
    if (shells[i] > 0) return i;
  }
  return 0;
}

function drawElectrons(stage, shells, centerX, centerY, step, valenceIndex) {
  shells.forEach((count, shellIndex) => {
    const radius = step * (shellIndex + 1);
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count - Math.PI / 2 + shellIndex * 0.22;
      const electron = document.createElement("div");
      electron.className = `electron ${shellIndex === valenceIndex ? "valence-electron" : ""}`;
      electron.textContent = "−";
      electron.style.left = `${centerX + Math.cos(angle) * radius - 10}px`;
      electron.style.top = `${centerY + Math.sin(angle) * radius - 10}px`;
      stage.appendChild(electron);
    }
  });
}

function addLabel(parent, text, x, y) {
  const label = document.createElement("div");
  label.className = "atom-label";
  label.textContent = text;
  label.style.left = `${x}px`;
  label.style.top = `${y}px`;
  parent.appendChild(label);
}

function renderInfo() {
  const rows = [
    ["Elemento", currentElement.nome],
    ["Símbolo", currentElement.simbolo],
    ["Número atômico", currentElement.numeroAtomico],
    ["Massa aprox.", currentElement.massa],
    ["Prótons", currentElement.protons],
    ["Nêutrons aprox.", currentElement.neutrons],
    ["Elétrons", currentElement.eletrons + electronOffset],
    ["Camadas", buildIonShells(currentElement, electronOffset).join(" - ")],
    ["Camada valência", currentElement.camadaValencia],
    ["Elétrons valência", currentElement.eletronsValencia],
    ["Tipo", currentElement.tipo],
    ["Condutividade", currentElement.condutividade],
    ["Tendência", currentElement.tendencia]
  ];

  $("#elementInfo").innerHTML = rows.map(([key, value]) => `
    <div class="data-row"><strong>${key}</strong><span>${value}</span></div>
  `).join("");

  const typeExplanation = currentElement.tipo === "Metal"
    ? "Metais tendem a perder elétrons e, no estado sólido, podem possuir elétrons livres ou deslocalizados. Isso explica sua alta condutividade elétrica."
    : currentElement.tipo === "Gás nobre"
      ? "Gases nobres têm camada de valência completa e quase não reagem em condições comuns."
      : "Ametais tendem a ganhar ou compartilhar elétrons para completar sua camada de valência.";

  $("#elementExplanation").textContent = `${currentElement.explicacao} ${typeExplanation}`;
}

function renderIonStatus() {
  const charge = currentElement.protons - (currentElement.eletrons + electronOffset);
  if (charge === 0) {
    $("#ionStatus").textContent = `${currentElement.nome} neutro: prótons e elétrons estão em equilíbrio.`;
    return;
  }

  if (charge > 0) {
    $("#ionStatus").textContent = `${currentElement.simbolo}${charge === 1 ? "+" : charge + "+"}: virou cátion. Há mais prótons do que elétrons.`;
    return;
  }

  $("#ionStatus").textContent = `${currentElement.simbolo}${Math.abs(charge) === 1 ? "−" : Math.abs(charge) + "−"}: virou ânion. Há mais elétrons do que prótons.`;
}

function renderBond() {
  if (activeBond === "ionic") renderIonic();
  if (activeBond === "covalent") renderCovalent();
  if (activeBond === "metallic") renderMetallic(false);
}

function renderIonic(animated = false) {
  const board = $("#bondBoard");
  board.className = "simulation-board";
  board.innerHTML = `
    <div class="sim-atom" style="left:18%;top:34%;">Na</div>
    <div class="sim-atom" style="left:68%;top:34%;background:#2f7771;">Cl</div>
    <div class="small-electron ${animated ? "moving-transfer" : ""}" style="left:25%;top:38%;"></div>
    <div class="arrow" style="left:38%;top:47%;width:22%;"></div>
    <div class="bond-label" style="left:16%;top:69%;">Na → Na+</div>
    <div class="bond-label" style="left:65%;top:69%;">Cl → Cl−</div>
    <div class="bond-label" style="left:39%;top:15%;">Cargas opostas se atraem</div>
  `;
  $("#bondActions").innerHTML = `<button class="retro-button" id="animateIonic" type="button">Animar transferência</button>`;
  $("#animateIonic").addEventListener("click", () => renderIonic(true));
  $("#bondText").textContent = "Na ligação iônica, um átomo transfere elétrons para outro. O metal tende a perder elétrons e virar cátion. O ametal tende a ganhar elétrons e virar ânion. Como cargas opostas se atraem, os íons ficam unidos.";
  $("#whatSeeing").textContent = whatText.ionic;
}

function renderCovalent(highlight = false) {
  const board = $("#bondBoard");
  board.className = "simulation-board";
  board.innerHTML = `
    <div class="sim-atom" style="left:43%;top:32%;width:110px;height:110px;background:#2f7771;">O</div>
    <div class="sim-atom" style="left:21%;top:42%;width:72px;height:72px;">H</div>
    <div class="sim-atom" style="left:70%;top:42%;width:72px;height:72px;">H</div>
    <div class="small-electron ${highlight ? "shared-glow" : ""}" style="left:36%;top:48%;"></div>
    <div class="small-electron ${highlight ? "shared-glow" : ""}" style="left:39%;top:53%;"></div>
    <div class="small-electron ${highlight ? "shared-glow" : ""}" style="left:62%;top:48%;"></div>
    <div class="small-electron ${highlight ? "shared-glow" : ""}" style="left:59%;top:53%;"></div>
    <div class="bond-label" style="left:35%;top:70%;">compartilhamento</div>
  `;
  $("#bondActions").innerHTML = `<button class="retro-button" id="highlightPairs" type="button">Destacar pares compartilhados</button>`;
  $("#highlightPairs").addEventListener("click", () => renderCovalent(true));
  $("#bondText").textContent = "Na ligação covalente, os átomos compartilham elétrons. Esse tipo de ligação ocorre geralmente entre ametais.";
  $("#whatSeeing").textContent = whatText.covalent;
}

function renderMetallic(voltage) {
  const board = $("#bondBoard");
  board.className = `simulation-board ${voltage ? "voltage" : ""}`;
  let html = `<div class="bond-label" style="left:40%;top:7%;">mar de elétrons</div>`;
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 5; col++) {
      html += `<div class="metal-ion" style="left:${17 + col * 16}%;top:${28 + row * 19}%;">Cu+</div>`;
    }
  }
  for (let i = 0; i < 11; i++) {
    html += `<div class="small-electron free-electron" style="left:${12 + i * 7}%;top:${21 + (i % 4) * 17}%;"></div>`;
  }
  if (voltage) html += `<div class="arrow" style="left:18%;top:84%;width:60%;"></div>`;
  board.innerHTML = html;
  $("#bondActions").innerHTML = `<button class="retro-button" id="applyVoltage" type="button">Aplicar tensão elétrica</button>`;
  $("#applyVoltage").addEventListener("click", () => renderMetallic(true));
  $("#bondText").textContent = "Na ligação metálica, os átomos formam uma rede e alguns elétrons ficam deslocalizados. Esses elétrons podem se mover pelo material, explicando a condutividade elétrica dos metais.";
  $("#whatSeeing").textContent = whatText.metallic;
}

function renderPhysics() {
  if (activePhysics === "electrostatic") renderElectrostatic();
  if (activePhysics === "electrodynamic") renderElectrodynamic(false);
  if (activePhysics === "thermo") renderThermo();
}

function renderElectrostatic() {
  $("#physicsBoard").className = "simulation-board physics-board";
  $("#physicsBoard").innerHTML = `
    <div class="charge" style="left:12%;top:20%;">+</div>
    <div class="charge" style="left:31%;top:20%;">+</div>
    <div class="arrow" style="left:25%;top:28%;width:7%;transform:rotate(180deg);"></div>
    <div class="arrow" style="left:25%;top:28%;width:7%;"></div>
    <div class="charge negative" style="left:12%;top:58%;">−</div>
    <div class="charge negative" style="left:31%;top:58%;">−</div>
    <div class="arrow" style="left:25%;top:66%;width:7%;transform:rotate(180deg);"></div>
    <div class="arrow" style="left:25%;top:66%;width:7%;"></div>
    <div class="charge" style="left:64%;top:39%;">+</div>
    <div class="charge negative" style="left:82%;top:39%;">−</div>
    <div class="arrow" style="left:70%;top:48%;width:13%;"></div>
    <div class="bond-label" style="left:42%;top:8%;">iguais repelem, opostas atraem</div>
  `;
  $("#physicsActions").innerHTML = "";
  $("#physicsText").textContent = "A eletrostática nasce do desequilíbrio de cargas. Um corpo pode ficar eletrizado quando ganha ou perde elétrons. Cargas iguais se repelem. Cargas opostas se atraem.";
  $("#whatSeeing").textContent = "Você está vendo cargas elétricas paradas interagindo: sinais iguais se afastam e sinais opostos se aproximam.";
}

function renderElectrodynamic(on) {
  const board = $("#physicsBoard");
  board.className = `simulation-board physics-board ${on ? "current-on" : ""}`;
  let electrons = "";
  for (let i = 0; i < 9; i++) {
    electrons += `<div class="wire-electron" style="left:${18 + i * 7}%;top:${48 + (i % 3) * 6}%;"></div>`;
  }
  board.innerHTML = `
    <div class="battery">+ | −</div>
    <div class="wire"></div>
    ${electrons}
    <div class="arrow" style="left:33%;top:76%;width:43%;"></div>
    <div class="bond-label" style="left:38%;top:18%;">movimento orientado de elétrons</div>
  `;
  $("#physicsActions").innerHTML = `<button class="retro-button" id="turnPotential" type="button">Ligar diferença de potencial</button>`;
  $("#turnPotential").addEventListener("click", () => renderElectrodynamic(true));
  $("#physicsText").textContent = "A eletrodinâmica estuda cargas elétricas em movimento. Em fios metálicos, a corrente elétrica ocorre pelo movimento ordenado de elétrons livres.";
  $("#whatSeeing").textContent = "Você está vendo elétrons livres em um fio metálico. Ao ligar a diferença de potencial, o movimento fica mais orientado.";
}

function renderThermo() {
  const board = $("#physicsBoard");
  board.className = "simulation-board physics-board";
  board.innerHTML = `
    <div class="state-box" style="left:4%;"><h3>Sólido</h3></div>
    <div class="state-box" style="left:36%;"><h3>Líquido</h3></div>
    <div class="state-box" style="left:68%;"><h3>Gasoso</h3></div>
  `;

  const boxes = [
    { left: 4, top: 15, pattern: "solid" },
    { left: 36, top: 15, pattern: "liquid" },
    { left: 68, top: 15, pattern: "gas" }
  ];

  boxes.forEach((box) => {
    for (let i = 0; i < 12; i++) {
      const particle = document.createElement("div");
      particle.className = "thermal-particle";
      const x = box.pattern === "gas" ? 10 + (i * 17) % 72 : 18 + (i % 4) * 15;
      const y = box.pattern === "solid" ? 34 + Math.floor(i / 4) * 14 : 28 + ((i * 19) % 52);
      particle.style.left = `${box.left + (x * 0.28)}%`;
      particle.style.top = `${box.top + (y * 0.68)}%`;
      particle.style.animation = `${box.pattern === "solid" ? "pulse" : "wander"} ${Math.max(0.5, 3.8 - temp / 30)}s ease-in-out infinite alternate`;
      board.appendChild(particle);
    }
  });

  $("#physicsActions").innerHTML = `
    <label class="temp-control" for="tempSlider">Temperatura
      <input id="tempSlider" type="range" min="0" max="100" value="${temp}">
      <span>${temp}%</span>
    </label>
  `;
  $("#tempSlider").addEventListener("input", (event) => {
    temp = Number(event.target.value);
    renderThermo();
  });
  $("#physicsText").textContent = "A temperatura está relacionada à agitação média das partículas. Quanto maior a agitação média, maior tende a ser a temperatura. Calor é energia transferida por diferença de temperatura.";
  $("#whatSeeing").textContent = whatText.thermo;
}

window.addEventListener("resize", drawAtom);
init();
