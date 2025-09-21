// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "I give her all my love", time: 8.5},
  { text: "That's all i do", time: 10.6},
  { text: "And if you saw my love", time:  16},
  { text: "You'd love her too", time: 19},
  { text: "I love her", time: 23},
  { text: "She gives me everything", time: 29},
  { text: "And tenderly", time: 32},
  { text: "The kiss my lover brings", time: 37},
  { text: "She brings to me", time: 40},
  { text: "And i love her", time: 44},
  { text: "A love like ours", time: 50},
  { text: "Could never die", time: 55},
  { text: "As long as i, have your near me", time: 59 },
  { text: "Brigth are the stars that shine", time: 67},
  { text: "darks is the sky", time: 70 },
  { text: "I know this love of mine", time: 75 },
  { text: "Will never die", time: 78 },
  { text: "And i love her", time: 81},
  { text: "Brigth are the stars that shine", time: 109 },
  { text: "Dark is the sky", time: 112 },
  { text: "I know this love of mine", time: 117},
  { text: "Will never die", time: 120 },
  { text: "And i love her", time: 123},
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);