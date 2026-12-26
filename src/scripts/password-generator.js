(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const modeEls = Array.from(document.querySelectorAll('input[name="mode"]'));
  const lengthEl = $("length");
  const lengthValueEl = $("lengthValue");
  const outputEl = $("passwordOutput");
  const statusEl = $("status");
  const countEl = $("characterCount");
  const strengthLabelEl = $("strengthLabel");
  const strengthBarEl = $("strengthBar");
  const randomPanel = $("randomPanel");
  const passphrasePanel = $("passphrasePanel");

  const baseSets = {
    uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lowercase: "abcdefghijklmnopqrstuvwxyz",
    numbers: "0123456789",
    symbols: "!@#$%^&*_-+=?.,:;~"
  };
  const confusing = new Set("O0oIilL1|`'\"{}[]()<>;:,.");
  const phraseSymbols = ["!", "?", "#", "%", "+", "=", "~", "*"];
  const separators = {
    easy: ["-"],
    secure: ["-", "_"],
    maximum: ["-", "_", ".", "+", "~"]
  };
  const wordLists = {
    english: ["river","forest","coffee","window","silver","garden","planet","breeze","anchor","candle","meadow","harbor","rocket","pencil","sunset","winter","bridge","orange","castle","signal","hammer","cloud","lantern","violet","marble","thread","compass","velvet","shadow","morning","island","falcon","folder","camera","button","notebook","timber","pepper","tunnel","music"],
    slovenian: ["reka","gozd","kava","okno","srebro","vrt","planet","veter","sidro","sveca","travnik","pristan","raketa","svincnik","sonce","zima","most","oranzna","grad","signal","kladivo","oblak","svetilka","vijolica","marmor","nit","kompas","zamet","senca","jutro","otok","sokol","mapa","kamera","gumb","zvezek","les","poper","predor","glasba"],
    spanish: ["rio","bosque","cafe","ventana","plata","jardin","planeta","brisa","ancla","vela","pradera","puerto","cohete","lapiz","atardecer","invierno","puente","naranja","castillo","senal","martillo","nube","linterna","violeta","marmol","hilo","brujula","terciopelo","sombra","manana","isla","halcon","carpeta","camara","boton","cuaderno","madera","pimienta","tunel","musica"],
    german: ["fluss","wald","kaffee","fenster","silber","garten","planet","brise","anker","kerze","wiese","hafen","rakete","bleistift","abendrot","winter","bruecke","orange","schloss","signal","hammer","wolke","laterne","veilchen","marmor","faden","kompass","samt","schatten","morgen","insel","falke","ordner","kamera","knopf","heft","holz","pfeffer","tunnel","musik"],
    french: ["riviere","foret","cafe","fenetre","argent","jardin","planete","brise","ancre","bougie","prairie","port","fusee","crayon","coucher","hiver","pont","orange","chateau","signal","marteau","nuage","lanterne","violette","marbre","fil","boussole","velours","ombre","matin","ile","faucon","dossier","camera","bouton","cahier","bois","poivre","tunnel","musique"],
    italian: ["fiume","foresta","caffe","finestra","argento","giardino","pianeta","brezza","ancora","candela","prato","porto","razzo","matita","tramonto","inverno","ponte","arancia","castello","segnale","martello","nuvola","lanterna","viola","marmo","filo","bussola","velluto","ombra","mattina","isola","falco","cartella","camera","bottone","quaderno","legno","pepe","tunnel","musica"]
  };

  function randomInt(max) {
    if (!window.crypto || !window.crypto.getRandomValues) throw new Error("Secure randomness is not available in this browser.");
    if (max <= 0) throw new Error("Invalid random range.");
    const limit = Math.floor(0x100000000 / max) * max;
    const arr = new Uint32Array(1);
    do { window.crypto.getRandomValues(arr); } while (arr[0] >= limit);
    return arr[0] % max;
  }
  const pick = (arrOrString) => arrOrString[randomInt(arrOrString.length)];
  const shuffle = (items) => {
    const out = items.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = randomInt(i + 1);
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  };
  const capitalize = (word) => word.charAt(0).toLocaleUpperCase() + word.slice(1);

  function currentMode() {
    return modeEls.find(el => el.checked)?.value || "random";
  }
  function filteredSet(key) {
    const raw = baseSets[key];
    if (!$("excludeConfusing").checked) return raw;
    return Array.from(raw).filter(ch => !confusing.has(ch)).join("");
  }
  function generateRandomPassword() {
    const length = Math.max(20, parseInt(lengthEl.value, 10) || 20);
    const selected = [];
    if ($("uppercase").checked) selected.push(filteredSet("uppercase"));
    if ($("lowercase").checked) selected.push(filteredSet("lowercase"));
    if ($("numbers").checked) selected.push(filteredSet("numbers"));
    if ($("symbols").checked) selected.push(filteredSet("symbols"));
    const usable = selected.filter(Boolean);
    if (!usable.length) throw new Error("Select at least one character type.");
    const all = usable.join("");
    const chars = usable.map(set => pick(set));
    while (chars.length < length) chars.push(pick(all));
    return shuffle(chars).join("").slice(0, length);
  }
  function generatePassphrase() {
    const language = $("language").value;
    const style = $("style").value;
    const wordsNeeded = style === "easy" ? 4 : style === "secure" ? 5 : 6;
    const wordSource = wordLists[language] || wordLists.english;
    const sepList = separators[style] || separators.easy;
    let words = [];
    for (let i = 0; i < wordsNeeded; i++) words.push(pick(wordSource));
    if ($("phraseCaps").checked) {
      words = words.map((word, index) => style === "easy" ? capitalize(word) : (randomInt(2) || index === 0 ? capitalize(word) : word));
    }
    let result = "";
    words.forEach((word, index) => {
      result += word;
      if (index < words.length - 1) result += style === "maximum" ? pick(sepList) : sepList[index % sepList.length];
    });
    if ($("phraseNumbers").checked) {
      const digits = style === "easy" ? String(10 + randomInt(90)) : String(100 + randomInt(900)) + (style === "maximum" ? String(randomInt(10)) : "");
      result += pick(sepList) + digits;
    }
    if ($("phraseSymbols").checked) {
      result += style === "easy" ? pick(["!", "?"]) : pick(phraseSymbols) + (style === "maximum" ? pick(phraseSymbols) : "");
    }
    while (result.length < 20) {
      result += pick(sepList) + pick(wordSource);
    }
    return result;
  }
  function estimateStrength(value) {
    if (!value) return {label: "-", width: "0%", cls: "strength-low"};
    if (currentMode() === "passphrase") return {label: "Limited word list — prefer Random Password", width: "32%", cls: "strength-low"};
    const len = value.length;
    const hasLower = /[a-z]/.test(value);
    const hasUpper = /[A-Z]/.test(value);
    const hasDigit = /\d/.test(value);
    const hasSymbol = /[^A-Za-z0-9]/.test(value);
    const variety = [hasLower, hasUpper, hasDigit, hasSymbol].filter(Boolean).length;
    let score = 0;
    if (len >= 20) score += 2;
    if (len >= 28) score += 1;
    if (len >= 40) score += 1;
    score += Math.max(0, variety - 1);
    if (currentMode() === "passphrase" && value.split(/[-_.+~\s]/).length >= 4) score += 1;
    if (score >= 6) return {label: "Very strong", width: "100%", cls: "strength-very-strong"};
    if (score >= 4) return {label: "Strong", width: "78%", cls: "strength-strong"};
    if (score >= 3) return {label: "Good", width: "56%", cls: "strength-good"};
    return {label: "Needs options", width: "32%", cls: "strength-low"};
  }
  function updateMeta(value) {
    countEl.textContent = `${value.length} character${value.length === 1 ? "" : "s"}`;
    const strength = estimateStrength(value);
    strengthLabelEl.textContent = `Strength: ${strength.label}`;
    strengthBarEl.style.width = strength.width;
    strengthBarEl.className = strength.cls;
  }
  function generate() {
    try {
      const value = currentMode() === "passphrase" ? generatePassphrase() : generateRandomPassword();
      outputEl.value = value;
      updateMeta(value);
      statusEl.textContent = "Generated locally in your browser.";
    } catch (error) {
      outputEl.value = "";
      updateMeta("");
      statusEl.textContent = error.message;
    }
  }
  function switchMode() {
    const passphrase = currentMode() === "passphrase";
    randomPanel.classList.toggle("is-hidden", passphrase);
    passphrasePanel.classList.toggle("is-hidden", !passphrase);
    generate();
  }
  lengthEl.addEventListener("input", () => { lengthValueEl.textContent = lengthEl.value; generate(); });
  modeEls.forEach(el => el.addEventListener("change", switchMode));
  document.querySelectorAll("#randomPanel input, #passphrasePanel input, #passphrasePanel select").forEach(el => el.addEventListener("change", generate));
  $("generateBtn").addEventListener("click", generate);
  $("copyBtn").addEventListener("click", async () => {
    if (!outputEl.value) return;
    try {
      await navigator.clipboard.writeText(outputEl.value);
      statusEl.textContent = "Copied to clipboard.";
    } catch (error) {
      outputEl.focus();
      outputEl.select();
      statusEl.textContent = "Copy failed. Select the text and copy it manually.";
    }
  });
  lengthValueEl.textContent = lengthEl.value;
  switchMode();
})();
