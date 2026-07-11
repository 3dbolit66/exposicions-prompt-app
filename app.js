const ids = [
  "count","personType","age","height","body","hair","season","clothing","garment",
  "shoes","pose","accessory","artType","artStyle","artCount","artFormat","frame",
  "palette","gallery","wall","floor","lighting","ratio","quality","notes"
];

const $ = (id) => document.getElementById(id);

const presets = {
  elegantWoman: {
    count: "1", personType: "Dona", age: "45 anys", height: "Mitjana",
    body: "Normal", hair: "Cabell recollit en un monyo baix", season: "Estiu",
    clothing: "Elegant", garment: "Brusa i pantalons rectes",
    shoes: "Sabates elegants planes", pose: "Dreta, observant els quadres",
    accessory: "Bossa de mà discreta", artStyle: "Abstracte contemporani"
  },
  elderlyMan: {
    count: "1", personType: "Home", age: "80 anys", height: "Mitjana",
    body: "Normal", hair: "Cabell gris", season: "Hivern",
    clothing: "Clàssic", garment: "Abric llarg", shoes: "Mocassins",
    pose: "Amb les mans darrere l’esquena", accessory: "Bastó",
    artStyle: "Paisatgístic"
  },
  youngCouple: {
    count: "2", personType: "Parella", age: "25 anys", height: "Mitjana",
    body: "Normal", hair: "Mitja melena", season: "Entretemps",
    clothing: "Minimalista", garment: "Texans i camisa", shoes: "Vambes",
    pose: "Dreta, observant els quadres", accessory: "Cap",
    artStyle: "Fotografia contemporània"
  },
  family: {
    count: "4", personType: "Família", age: "45 anys", height: "Mitjana",
    body: "Normal", hair: "Cabell curt", season: "Estiu",
    clothing: "Casual", garment: "Samarreta i pantalons curts", shoes: "Vambes",
    pose: "Assenyalant una obra", accessory: "Motxilla",
    artStyle: "Pop art"
  },
  students: {
    count: "5", personType: "Grup mixt", age: "25 anys", height: "Mitjana",
    body: "Normal", hair: "Cabell llarg", season: "Entretemps",
    clothing: "Urbà", garment: "Texans i camisa", shoes: "Vambes",
    pose: "Llegint la cartela", accessory: "Motxilla",
    artStyle: "Abstracte contemporani"
  }
};

const randomizable = ids.filter(id => id !== "notes");

function setValue(id, value) {
  const el = $(id);
  if (!el) return;
  const option = [...el.options].find(opt => opt.value === value || opt.text === value);
  if (option) el.value = option.value;
}

function applyPreset(name) {
  if (!name || !presets[name]) return;
  Object.entries(presets[name]).forEach(([id, value]) => setValue(id, value));
  generatePrompt();
}

function randomize() {
  randomizable.forEach(id => {
    const el = $(id);
    if (el && el.tagName === "SELECT") {
      const options = [...el.options];
      el.selectedIndex = Math.floor(Math.random() * options.length);
    }
  });
  $("preset").value = "";
  generatePrompt();
}

function generatePrompt() {
  const v = Object.fromEntries(ids.map(id => [id, $(id).value.trim()]));
  const plural = Number(v.count) > 1;

  const prompt = `PROMPT MASTER — EXPOSICIONS v1.0

OBJECTIU
Crear una fotografia ${v.quality.toLowerCase()} d’una escena d’exposició d’art, amb composició neta, realista i perfectament frontal.

ESCENA
${v.gallery}. Paret ${v.wall.toLowerCase()}, terra de ${v.floor.toLowerCase()} i ${v.lighting.toLowerCase()}. Ambient museístic elegant, creïble i sobri.

PERSONATGES
Nombre: ${v.count}.
Tipologia principal: ${v.personType}.
Edat aproximada: ${v.age}.
Alçada: ${v.height.toLowerCase()}.
Complexió: ${v.body.toLowerCase()}.
Cabell: ${v.hair.toLowerCase()}.
Els personatges han d’estar vistos des del darrere, amb proporcions anatòmiques naturals i diferenciació realista entre individus${plural ? ", sense duplicar rostres, cossos ni vestuari" : ""}.

VESTUARI
Temporada: ${v.season}.
Estil: ${v.clothing.toLowerCase()}.
Peça principal: ${v.garment.toLowerCase()}.
Calçat: ${v.shoes.toLowerCase()}.
Accessoris: ${v.accessory.toLowerCase()}.
Postura: ${v.pose.toLowerCase()}.

OBRES D’ART
${v.artCount} de tipus ${v.artType.toLowerCase()}, estil ${v.artStyle.toLowerCase()}, format ${v.artFormat.toLowerCase()}, amb ${v.frame.toLowerCase()}. Paleta cromàtica: ${v.palette.toLowerCase()}.
Les obres han de ser originals i fictícies, sense copiar exactament cap obra protegida ni incloure signatures o marques llegibles.

COMPOSICIÓ I CÀMERA — BLOQUEIG ESTRICTE
Càmera col·locada exactament perpendicular a la paret.
Vista completament frontal, centrada i simètrica.
Cap línia de fuga lateral.
Cap perspectiva obliqua.
Els quatre costats dels marcs han de quedar paral·lels als límits de la imatge.
Les obres no poden aparèixer inclinades, deformades ni en escorç.
Els personatges s’han de veure de cos sencer, des del cap fins als peus, incloent tot el calçat.
Càmera a una distància suficient perquè cap part del cos quedi tallada.
Els visitants se situen davant de les obres, sense tapar-les completament.
Format final: ${v.ratio}.

REALISME
Textures naturals de pell, cabell, roba, paret, marcs i terra.
Plecs i caiguda del teixit coherents.
Il·luminació física realista.
Postures relaxades i distribució natural del pes corporal.
Sense aspecte d’il·lustració, render 3D ni imatge artificial.

INDICACIONS ADDICIONALS
${v.notes || "Cap indicació addicional."}

NEGATIUS
No perspectiva lateral, no càmera diagonal, no vista de tres quarts, no marcs trapezoidals, no quadres inclinats, no peus tallats, no cossos tallats, no extremitats duplicades, no mans deformes, no anatomia impossible, no persones clonades, no aparença de maniquí, no text llegible, no logotips, no marques d’aigua, no subtítols.`;

  $("output").value = prompt;
  $("status").textContent = "Prompt actualitzat.";
  setTimeout(() => $("status").textContent = "", 1400);
}

async function copyPrompt() {
  const text = $("output").value;
  try {
    await navigator.clipboard.writeText(text);
    $("status").textContent = "Prompt copiat.";
  } catch {
    $("output").select();
    document.execCommand("copy");
    $("status").textContent = "Prompt copiat.";
  }
  setTimeout(() => $("status").textContent = "", 1400);
}

function resetForm() {
  document.querySelectorAll("select").forEach(el => el.selectedIndex = 0);
  $("preset").value = "";
  $("count").value = "1";
  $("age").value = "45 anys";
  $("height").value = "Mitjana";
  $("body").value = "Normal";
  $("hair").value = "Cabell recollit en un monyo baix";
  $("season").value = "Estiu";
  $("clothing").value = "Elegant";
  $("garment").value = "Brusa i pantalons rectes";
  $("shoes").value = "Sabates elegants planes";
  $("pose").value = "Dreta, observant els quadres";
  $("accessory").value = "Bossa de mà discreta";
  $("artType").value = "Pintures";
  $("artStyle").value = "Abstracte contemporani";
  $("artCount").value = "2 obres grans";
  $("artFormat").value = "Vertical";
  $("frame").value = "Marc fi de fusta clara";
  $("palette").value = "Neutres càlids";
  $("gallery").value = "Galeria contemporània minimalista";
  $("wall").value = "Blanca";
  $("floor").value = "Fusta clara";
  $("lighting").value = "Il·luminació suau de museu";
  $("ratio").value = "4:5 vertical";
  $("quality").value = "Fotorealisme editorial";
  $("notes").value = "";
  generatePrompt();
}

$("preset").addEventListener("change", e => applyPreset(e.target.value));
$("randomBtn").addEventListener("click", randomize);
$("resetBtn").addEventListener("click", resetForm);
$("generateBtn").addEventListener("click", generatePrompt);
$("copyBtn").addEventListener("click", copyPrompt);

ids.forEach(id => $(id).addEventListener("change", generatePrompt));
$("notes").addEventListener("input", generatePrompt);

generatePrompt();
