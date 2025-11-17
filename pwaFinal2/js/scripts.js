// ✅ Cuando la página carga, mostrar “Inicio”
document.addEventListener("DOMContentLoaded", () => {
  qsomos(); 
});

// ✅ INICIO
function qsomos() {
  const info = {
    "titulo": "Los Corridos Tumbados son:",
    "mision": "Los corridos tumbados son un estilo moderno de música mexicana que mezcla corridos tradicionales con influencias de trap, hip-hop y música urbana. Suelen hablar de la vida en la calle, historias personales o problemas sociales, pero con un ritmo más relajado y letras más atrevidas que los corridos clásicos. 🎵",
    "vision": "La visión de los corridos tumbados es ser un género musical que refleje la realidad de los jóvenes urbanos, combinando la tradición de los corridos con la modernidad del trap y otros estilos, llegando a nuevas audiencias a nivel global.",
    "valores": "Innovación, trabajo en equipo, compromiso, responsabilidad y pasión por la tecnología."
  };

  document.getElementById("display").innerHTML = `
    <section style="max-width:900px; margin:auto;">
      <h2 style="color:#0d426d; font-size:2rem; margin-bottom:10px;">${info.titulo}</h2>

      <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(250px,1fr)); gap:20px; margin-top:20px;">
        <div style="background:white; border-radius:10px; padding:20px; box-shadow:0 4px 8px rgba(0,0,0,0.1);">
          <img src="img/ct1.png" alt="Misión" style="width:100%; border-radius:8px;">
          <h3 style="color:#0d426d; margin-top:10px;">Misión</h3>
          <p>${info.mision}</p>
        </div>

        <div style="background:white; border-radius:10px; padding:20px; box-shadow:0 4px 8px rgba(0,0,0,0.1);">
          <img src="img/ct2.jpg" alt="Visión" style="width:100%; border-radius:8px;">
          <h3 style="color:#0d426d; margin-top:10px;">Visión</h3>
          <p>${info.vision}</p>
        </div>

        <div style="background:white; border-radius:10px; padding:20px; box-shadow:0 4px 8px rgba(0,0,0,0.1);">
          <img src="img/ct1.png" alt="Valores" style="width:100%; border-radius:8px;">
          <h3 style="color:#0d426d; margin-top:10px;">Valores</h3>
          <p>${info.valores}</p>
        </div>
      </div>

     
  `;

  activarMenu('Inicio');
}

// ✅ ARTISTAS (placeholder)
// ✅ ARTISTAS
function servicios() {
  const info = {
    "titulo": "Los mejores artistas del momento son:",
    "mision": "Natanael Cano",
    "imagen_mision": "./img/nata.jpg",
    "vision": "Junior H",
    "imagen_vision": "./img/junior.jpg",
    "valores": "Gabito Ballesteros"
  };

  // Lista de artistas con descripción y foto
  const artistas = [
    {
      nombre: info.mision,
      img: info.imagen_mision,
      desc: "Pionero de los corridos tumbados, mezcla el trap con el regional mexicano creando un estilo único y moderno."
    },
    {
      nombre: info.vision,
      img: info.imagen_vision,
      desc: "Con un tono melancólico y letras profundas, Junior H ha llevado los corridos tumbados a un nivel más introspectivo y urbano."
    },
    {
      nombre: info.valores,
      img: "./img/gabito.jpg",
      desc: "Versátil y carismático, Gabito combina lo tradicional y lo moderno, consolidándose como una de las promesas del género."
    }
  ];

  // Generamos el HTML dinámico
  const artistasHTML = artistas.map(artista => `
    <div style="
      background:white;
      border-radius:15px;
      box-shadow:0 6px 12px rgba(0,0,0,0.1);
      overflow:hidden;
      transition:transform .3s;
    " onmouseover="this.style.transform='scale(1.03)'" onmouseout="this.style.transform='scale(1)'">
      <img src="${artista.img}" alt="${artista.nombre}" style="width:100%; height:250px; object-fit:cover;">
      <div style="padding:15px; text-align:left;">
        <h3 style="color:#0d426d; margin-bottom:8px;">${artista.nombre}</h3>
        <p style="color:#333;">${artista.desc}</p>
      </div>
    </div>
  `).join('');

  // Mostramos en el main
  document.getElementById("display").innerHTML = `
    <section style="max-width:1000px; margin:auto; text-align:center;">
      <h2 style="color:#0d426d; font-size:2rem; margin-bottom:20px;">${info.titulo}</h2>
      <div style="
        display:grid;
        grid-template-columns:repeat(auto-fit,minmax(280px,1fr));
        gap:25px;
        padding:20px;
      ">
        ${artistasHTML}
      </div>
    </section>
  `;

  activarMenu('Artistas');
}


// ✅ MÚSICA (tu JSON + top 6)
function musica() {
  const info = {
    "titulo": "Explora Nuestra Música",
    "mision": "Ofrecer playlists con lo mejor de los géneros actuales, desde corridos tumbados hasta pop urbano.",
    "vision": "Ser el punto de encuentro para los amantes de la música nueva y alternativa.",
    "valores": "Diversidad musical, inclusión y ritmo sin límites."
  };

  // Top 6 canciones
  const topMusic = [
    { titulo: "PRC - Peso Pluma ft. Natanael Cano", img: "img/prc.jpg", desc: "El himno moderno del género, ritmo callejero y flow inconfundible." },
    { titulo: "AMG - Gabito Ballesteros, Natanael Cano, Peso Pluma", img: "img/amg.jpg", desc: "Un clásico instantáneo del movimiento tumbado." },
    { titulo: "Lady Gaga - Junior H", img: "img/lad.jpg", desc: "Sonido melancólico con toque urbano y letras profundas." },
    { titulo: "Siempre Pendientes - Fuerza Regida", img: "img/siempres.jpg", desc: "Poder, estilo y corridos para los verdaderos fans del género." },
    { titulo: "El Azul - Junior H ft. Peso Pluma", img: "img/azul.jpg", desc: "Dúo icónico con sonido elegante y moderno." },
    { titulo: "Qlona - Karol G ft. Peso Pluma", img: "img/qlona.jpg", desc: "Fusión urbana con ritmo pegajoso y estilo latino 🔥." }
  ];

  let topHTML = topMusic.map(song => `
    <div style="background:white; border-radius:15px; box-shadow:0 6px 12px rgba(0,0,0,0.1); overflow:hidden; transition:transform .3s;">
      <img src="${song.img}" alt="${song.titulo}" style="width:100%; height:180px; object-fit:cover;">
      <div style="padding:15px;">
        <h3 style="color:#0d426d;">${song.titulo}</h3>
        <p style="color:#333;">${song.desc}</p>
      </div>
    </div>
  `).join('');

  document.getElementById("display").innerHTML = `
    <section style="max-width:1000px; margin:auto; text-align:center;">
      <h2 style="color:#0d426d; font-size:2rem;">${info.titulo}</h2>
      <p style="margin:10px 0; font-size:1.1rem;">${info.mision}</p>
      <p style="font-style:italic; color:#444;">${info.vision}</p>
      <p><strong>${info.valores}</strong></p>

      <h3 style="margin-top:30px; color:#0d426d;">🎵 Top 6 del Momento</h3>

      <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(250px,1fr)); gap:20px; margin-top:20px;">
        ${topHTML}
      </div>
    </section>
  `;

  activarMenu('Música');
}

// ✅ TOP MUSIC (placeholder)
function topM() {
  document.getElementById("display").innerHTML = `
    <h2>🔥 Top Music</h2>
    <p>Ranking de los mejores corridos tumbados...</p>
  `;
  activarMenu('Top Music');
}

// ✅ Función para activar el botón del menú
function activarMenu(nombre) {
  const items = document.querySelectorAll(".menu-item");
  items.forEach(el => {
    el.classList.remove("active");
    if (el.textContent.trim() === nombre) {
      el.classList.add("active");
    }
  });
}

// ---------------------------------------
// Barra fija LED de conexión (pantalla inicio)
// ---------------------------------------
function updateConnectionBar() {
    const led = document.getElementById("led");
    const text = document.getElementById("led-text");

    if (!led || !text) return;

    if (navigator.onLine) {
        led.classList.remove("offline");
        led.classList.add("online");
        text.textContent = "Conectado";
    } else {
        led.classList.remove("online");
        led.classList.add("offline");
        text.textContent = "Sin conexión";
    }
}

window.addEventListener("online", updateConnectionBar);
window.addEventListener("offline", updateConnectionBar);
document.addEventListener("DOMContentLoaded", updateConnectionBar);
