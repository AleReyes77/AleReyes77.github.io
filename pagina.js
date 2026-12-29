const FRASES = [
  ["git push --force", "Borro lo que subieron los demás y dejo lo mío."],
  ["npm install", "Tráeme lo que necesito, y lo que necesita lo que necesito."],
  ["404 Not Found", "Llegaste bien, pero eso aquí no está."],
  ["while (true) { }", "Sigue hasta que alguien te detenga."],
  ["git blame index.js", "¿Quién escribió esta línea?"],
  ["// TODO: arreglar esto", "Lo vi, lo sé, y hoy no fue."],
  ["chmod 777 .", "Que entre quien quiera y haga lo que quiera."],
  ["if (error) return;", "Algo salió mal y prefiero no contarte."],
  ["SELECT * FROM clientes;", "Tráeme todo de todos los clientes."],
  ["ping google.com", "¿Estás ahí?"],
];

const $ = (id) => document.getElementById(id);

// ---------- La pantalla ----------

let actual = 0;
const subtitulo = $("subtitulo");

$("otra").hidden = false;
$("otra").addEventListener("click", () => {
  actual = (actual + 1) % FRASES.length;
  $("codigo").textContent = FRASES[actual][0];
  subtitulo.textContent = FRASES[actual][1];
  subtitulo.classList.remove("traduciendo");
  void subtitulo.offsetWidth; // reinicia la animación
  subtitulo.classList.add("traduciendo");
});

// ---------- Lo más nuevo ----------
// Lo prepara cada día el repositorio AleReyes77/AleReyes77. Si no responde, queda lo que trae el HTML.

const ORIGEN = "https://raw.githubusercontent.com/AleReyes77/AleReyes77/output/latest.json";

function ponerVideo({ id, title }) {
  if (!/^[\w-]{11}$/.test(id)) return;
  const enlace = $("video");
  enlace.href = `https://www.youtube.com/watch?v=${id}`;
  enlace.querySelector("img").src = `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;
  enlace.querySelector("span").textContent = title;
}

function ponerProyectos(proyectos) {
  const filas = proyectos
    .filter(({ url }) => url.startsWith("https://github.com/AleReyes77/"))
    .map(({ name, url, language }) => {
      const fila = document.createElement("li");
      const enlace = document.createElement("a");
      enlace.href = url;
      enlace.textContent = name;
      const lenguaje = document.createElement("span");
      lenguaje.textContent = language ?? "";
      fila.append(enlace, " ", lenguaje);
      return fila;
    });
  if (filas.length > 0) $("proyectos").replaceChildren(...filas);
}

try {
  const respuesta = await fetch(ORIGEN, { signal: AbortSignal.timeout(8000) });
  if (respuesta.ok) {
    const { videos, projects } = await respuesta.json();
    if (videos?.[0]) ponerVideo(videos[0]);
    if (projects) ponerProyectos(projects);
  }
} catch {
  // Sin conexión con GitHub: la página ya muestra enlaces que funcionan.
}
