/**
 * ============================================================================
 * EL TRAPICHE DE DON MARCOS — LIBRETA INTERACTIVA MÓVIL CON DESAYUNOS Y QR
 * ============================================================================
 */

// 1. GESTIÓN DEL LOGO EN PORTADA
const logoInput = document.getElementById("logo-input");
const logoDropzone = document.getElementById("logo-dropzone");
const coverLogoImg = document.getElementById("cover-logo-img");
const logoPlaceholder = document.getElementById("logo-placeholder");
const btnEditLogo = document.getElementById("btn-edit-logo");

function setLogoReady(srcUrl) {
  if (srcUrl) coverLogoImg.src = srcUrl;
  coverLogoImg.style.display = "block";
  logoPlaceholder.style.display = "none";
  logoDropzone.classList.add("has-image");
  btnEditLogo.style.display = "inline-block";
}

function setLogoEmpty() {
  coverLogoImg.style.display = "none";
  logoPlaceholder.style.display = "flex";
  logoDropzone.classList.remove("has-image");
  btnEditLogo.style.display = "none";
}

coverLogoImg.addEventListener("load", () => {
  if (coverLogoImg.naturalWidth > 0) setLogoReady();
});
coverLogoImg.addEventListener("error", setLogoEmpty);

if (coverLogoImg.complete) {
  coverLogoImg.naturalWidth > 0 ? setLogoReady() : setLogoEmpty();
}

logoInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file || !file.type.startsWith("image/")) return;
  const reader = new FileReader();
  reader.onload = (ev) => setLogoReady(ev.target.result);
  reader.readAsDataURL(file);
});

btnEditLogo.addEventListener("click", () => logoInput.click());

// 2. DATOS DEL MENÚ POR CATEGORÍA (INCLUYENDO SECCIÓN DE DESAYUNOS)
const MENU_DATA = {
  "Desayunos": [
    { name: "Desayuno Típico Montañero", desc: "Gallo pinto tradicional con culantro, dos huevos al gusto, queso Turrialba frito, natilla artesanal, plátano maduro y tortillas palmeadas.", price: 4200 },
    { name: "Pinto del Trapiche con Carne en Salsa", desc: "Gallo pinto recién salteado acompañado de lomito de res picado en salsa criolla, huevo frito, queso fresco y maduro.", price: 4950 },
    { name: "Huevos Rancheros a la Leña", desc: "Dos huevos estrellados sobre tortillas de maíz cascado bañados en salsa ranchera de tomate asado, frijoles molidos, aguacate y natilla.", price: 4350 },
    { name: "Chorreadas de Maíz Tierno con Natilla (2 Und.)", desc: "Tortillas dulces de maíz tierno molido al momento doradas al comal, acompañadas de queso Turrialba y natilla espesa.", price: 3450 },
    { name: "Empanadas Arregladas de Maíz (2 Und.)", desc: "Empanadas crocantes rellenas de frijol arreglado o queso Turrialba, coronadas con repollo fino, salsa rosada y queso rallado.", price: 3250 },
    { name: "Omelette Campesino de Turrialba y Olores", desc: "Tortilla esponjosa de tres huevos rellena de queso Turrialba, tomate maduro, cebolla morada, culantro y tostadas de pan casero.", price: 4100 },
    { name: "Tamal Asado Dulce con Café Chorreado", desc: "Porción generosa de tamal asado tradicional de maíz y queso horneado, servido con taza de café chorreado de Tarrazú.", price: 3150 },
    { name: "Tortillas Palmeadas con Queso y Natilla (3 Und.)", desc: "Tres tortillas gruesas de maíz cascado hechas a mano al comal con queso Turrialba derretido y natilla.", price: 2950 }
  ],
  "Entradas": [
    { name: "Chifrijo Clásico de Don Marcos", desc: "Frijoles tiernos, arroz blanco, chicharrón crocante de panza, pico de gallo, aguacate Hass y tortillas.", price: 4490 },
    { name: "Patacones con Frijoles Molidos y Turrialba", desc: "Cinco monedas crocantes de plátano verde con frijol arreglado, queso Turrialba y natilla artesanal.", price: 3505 },
    { name: "Enyucados Rellenos de Carne Mechada", desc: "Tres croquetas doradas de yuca tierna rellenas de lomito mechado jugoso y queso fresco.", price: 3815 },
    { name: "Ceviche Tico de Corvina al Limón Mesino", desc: "Cubos frescos de corvina marinados al momento con cebolla morada, culantro y chips de plátano.", price: 5045 },
    { name: "Empanadas de Chiverre y Queso (Trío)", desc: "Masa de maíz cascado crocante rellena de queso Turrialba con glaseado ligero de miel de tapa.", price: 3200 },
    { name: "Gallo de Chorizo Criollo", desc: "Dos tortillas recién palmeadas con chorizo artesanal de Sarchí a la brasa y chimichurri criollo.", price: 3630 },
    { name: "Sopa Negra con Huevo Pochado", desc: "Caldo concentrado de frijol negro con huevo pochado, culantro fresco y tortillas tostadas.", price: 3320 },
    { name: "Guacamole del Trapiche con Chicharrón", desc: "Aguacate Hass martajado al momento con limón mesino, chicharrón tostado y totopos.", price: 4365 }
  ],
  "Platos Principales": [
    { name: "Casado Tradicional de Don Marcos", desc: "Posta de cerdo braseada en salsa criolla, arroz, frijoles negros, maduro, queso frito y ensalada.", price: 5720 },
    { name: "Lomito Encebollado a la Leña", desc: "Medallón de lomito nacional (240 g) a la parrilla con cebolla caramelizada en tapa y yuca al mojo.", price: 8425 },
    { name: "Arroz con Pollo Festivo de Turno", desc: "Pechuga desmenuzada con achiote y olores frescos, acompañado de frijoles molidos y maduro.", price: 5475 },
    { name: "Costilla de Cerdo en Miel de Trapiche", desc: "Costillar horneado a baja temperatura lacado con reducción de caldo de caña, jengibre y yuca frita.", price: 7870 },
    { name: "Filete de Corvina al Mojo de Culantro", desc: "Filete fresco del Pacífico (220 g) sobre emulsión de culantro coyote, con arroz y patacones.", price: 8120 },
    { name: "Churrasco Criollo con Chimichurri", desc: "Corte jugoso de res (260 g) a las brasas, chorizo artesanal, yuca sancochada y pico de gallo.", price: 9165 },
    { name: "Arroz con Camarones del Pacífico", desc: "Arroz salteado con camarones jumbo, vegetales frescos, olores criollos y plátano maduro.", price: 8300 },
    { name: "Olla de Carne Completa de Domingo", desc: "Plato hondo tradicional con carne de res suave, yuca, plátano verde, maduro y arroz blanco.", price: 6640 }
  ],
  "Acompañamientos": [
    { name: "Yuca Frita al Mojo de Ajo", desc: "Bastones de yuca sancochada y frita crocante, terminados con ajo y culantro.", price: 2275 },
    { name: "Plátano Maduro con Queso y Natilla", desc: "Tajadas de plátano maduro dorado con queso Turrialba rallado y natilla espesa.", price: 2400 },
    { name: "Orden de Gallo Pinto Tradicional", desc: "Mezcla salteada de arroz y frijoles negros con culantro fresco y cebolla.", price: 2150 },
    { name: "Patacones Crocantes (4 Unidades)", desc: "Cuatro patacones de plátano verde recién fritos con sal marina y pico de gallo.", price: 2215 },
    { name: "Tortillas Palmeadas con Queso (3 Und.)", desc: "Tortillas de maíz cascado hechas al comal con queso Turrialba en la masa.", price: 2030 }
  ],
  "Bebidas": [
    { name: "Agua de Sapo Tradicional", desc: "Tapa de dulce de caña, infusión de jengibre fresco y limón mesino bien frío.", price: 2030 },
    { name: "Fresco Natural de Cas Frappé", desc: "Pulpa pura de cas costarricense endulzada ligeramente con miel de caña.", price: 2150 },
    { name: "Batido Cremoso de Guanábana", desc: "Pulpa seleccionada de guanábana batida con leche entera fría.", price: 2585 },
    { name: "Café Chorreado de Tarrazú", desc: "Café 100% Arábica de altura preparado en bolsa de tela tradicional.", price: 1905 },
    { name: "Guaro Sour del Trapiche (Cóctel)", desc: "Destilado de caña Cacique, reducción de tapa de dulce, limón mesino y angostura.", price: 3935 },
    { name: "Mojito de Caña y Hierbabuena", desc: "Ron añejo nacional, hierbabuena fresca, limón mesino y sirope de trapiche.", price: 4245 }
  ],
  "Postres": [
    { name: "Arroz con Leche de la Abuela", desc: "Cocción lenta en leche entera y evaporada, canela en astilla, clavo y limón.", price: 2770 },
    { name: "Tres Leches Artesanal del Trapiche", desc: "Bizcocho esponjoso embebido en mezcla tres leches con toque de ron añejo.", price: 3380 },
    { name: "Cajeta de Leche y Tapa con Queso", desc: "Dulce artesanal de leche reducido en paila servido tibio con queso Turrialba.", price: 2645 },
    { name: "Empanaditas de Chiverre (2 Und.)", desc: "Empanadas horneadas rellenas de conserva tradicional de chiverre y canela.", price: 2830 },
    { name: "Plátano Maduro en Miel de Caña y Ron", desc: "Plátano maduro horneado, glaseado con sirope de caña, ron añejo y natilla fría.", price: 3135 },
    { name: "Flan de Café Tarrazú y Caramelo", desc: "Flan sedoso infusionado con espresso de Tarrazú sobre caramelo de tapa de dulce.", price: 3200 }
  ]
};

const formatCRC = (n) => `₡${n.toLocaleString("es-CR")}`;

function renderAllPages() {
  Object.keys(MENU_DATA).forEach((cat) => {
    const container = document.getElementById(`list-${cat}`);
    if (!container) return;
    container.innerHTML = MENU_DATA[cat]
      .map(
        (item) => `
        <div class="dish-item-row">
          <div class="dish-copy">
            <h3>${item.name}</h3>
            <p>${item.desc}</p>
          </div>
          <div class="dish-tag-price">${formatCRC(item.price)}</div>
        </div>
      `
      )
      .join("");
  });
}

// 3. MOTOR DE LIBRETA 3D (PAGE-FLIP CON BOTONES, PESTAÑAS Y DESLIZAMIENTO TÁCTIL)
const sheets = Array.from(document.querySelectorAll(".flip-sheet"));
const ribbonTabs = document.querySelectorAll(".r-tab");
const btnPrev = document.getElementById("btn-prev-page");
const btnNext = document.getElementById("btn-next-page");
const pageCounter = document.getElementById("page-counter");

const PAGE_NAMES = ["Portada", "Desayunos", "Entradas", "Principales", "Acompañamientos", "Bebidas", "Postres"];
let currentPage = 0;

function updateNotebookFlip() {
  sheets.forEach((sheet, index) => {
    if (index < currentPage) {
      sheet.classList.add("flipped");
      sheet.style.zIndex = index + 1;
    } else {
      sheet.classList.remove("flipped");
      sheet.style.zIndex = sheets.length - index + 10;
    }
  });

  ribbonTabs.forEach((tab) => {
    const isActive = Number(tab.dataset.page) === currentPage;
    tab.classList.toggle("active", isActive);
    if (isActive) {
      tab.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  });

  btnPrev.disabled = currentPage === 0;
  btnNext.disabled = currentPage === sheets.length - 1;
  pageCounter.textContent = `${PAGE_NAMES[currentPage]} (${currentPage + 1} / ${sheets.length})`;
}

function goNextPage() {
  if (currentPage < sheets.length - 1) {
    currentPage++;
    updateNotebookFlip();
  }
}

function goPrevPage() {
  if (currentPage > 0) {
    currentPage--;
    updateNotebookFlip();
  }
}

btnNext.addEventListener("click", goNextPage);
btnPrev.addEventListener("click", goPrevPage);
document.getElementById("btn-start-flip").addEventListener("click", goNextPage);

ribbonTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    currentPage = Number(tab.dataset.page);
    updateNotebookFlip();
  });
});

// Gestos táctiles (Swipe izquierda / derecha)
const stage = document.getElementById("notebook-stage");
let touchStartX = 0;
let touchStartY = 0;

stage.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX;
  touchStartY = e.changedTouches[0].screenY;
}, { passive: true });

stage.addEventListener("touchend", (e) => {
  const deltaX = e.changedTouches[0].screenX - touchStartX;
  const deltaY = e.changedTouches[0].screenY - touchStartY;

  if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY) * 1.3) {
    if (deltaX < 0) {
      goNextPage();
    } else {
      goPrevPage();
    }
  }
}, { passive: true });

// 4. GENERADOR DE CÓDIGO QR
const qrModal = document.getElementById("qr-modal");
const qrImage = document.getElementById("qr-image");
const qrUrlInput = document.getElementById("qr-url-input");

const defaultUrl = window.location.href.startsWith("http")
  ? window.location.href
  : "https://eltrapichedonmarcos.cr/menu";

qrUrlInput.value = defaultUrl;

function updateQR(url) {
  const clean = url.trim() || defaultUrl;
  qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&margin=10&color=24150E&bgcolor=FFFFFF&data=${encodeURIComponent(clean)}`;
}

document.getElementById("btn-open-qr").addEventListener("click", () => {
  updateQR(qrUrlInput.value);
  qrModal.style.display = "flex";
});

document.getElementById("btn-close-qr").addEventListener("click", () => {
  qrModal.style.display = "none";
});

document.getElementById("btn-update-qr").addEventListener("click", () => updateQR(qrUrlInput.value));

qrModal.addEventListener("click", (e) => {
  if (e.target === qrModal) qrModal.style.display = "none";
});

document.getElementById("btn-download-qr").addEventListener("click", async () => {
  try {
    const res = await fetch(qrImage.src);
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "QR-El-Trapiche-de-Don-Marcos.png";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  } catch {
    window.open(qrImage.src, "_blank");
  }
});

// Inicializar libreta
document.addEventListener("DOMContentLoaded", () => {
  renderAllPages();
  updateNotebookFlip();
});