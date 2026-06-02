const brands = [
  {
    name: "LIBÉ",
    styles: ["feminine", "minimal", "resort"],
    work: ["hybrid", "office", "student"],
    budget: "mid",
    age: ["18-24", "25-34", "35-44"],
    strengths: "soft dresses, polished separates, easy Saigon-weekend pieces",
    fitNote: "Best for light layering and gentle waist definition.",
    pattern: "soft dress capsule",
    storeUrl: "https://libeworkshop.com/",
    image: "https://cdn.hstatic.net/files/1000370106/file/lb_05.26_thd_desktop_800x1000.jpg",
    imageSource: "Official LIBÉ catalog",
    catalog: ["puff-sleeve blouse", "midi dress", "cropped cardigan"],
    swatch: "#c76e7e",
  },
  {
    name: "Nosbyn",
    styles: ["minimal", "feminine", "resort"],
    work: ["office", "hybrid", "creative"],
    budget: "mid",
    age: ["25-34", "35-44", "45+"],
    strengths: "minimal womenswear, muted colors, repeatable capsule staples",
    fitNote: "Choose fluid trousers and boxy tops for humid work days.",
    pattern: "quiet minimal workwear",
    storeUrl: "https://nosbyn.com/",
    image: "https://theme.hstatic.net/200000571545/1000929382/14/home_slider_image_1_large.jpg?v=273",
    imageSource: "Official Nosbyn catalog",
    catalog: ["jersey dress", "wide-leg trousers", "boxy shirt"],
    swatch: "#466b57",
  },
  {
    name: "Cocosin",
    styles: ["feminine", "gown", "minimal"],
    work: ["office", "event", "hybrid"],
    budget: "premium",
    age: ["25-34", "35-44", "45+"],
    strengths: "elegant dresses, statement blouses, occasion-ready polish",
    fitNote: "Works well when you want structure without looking stiff.",
    pattern: "occasion dress-led",
    storeUrl: "https://www.cocosin.com/",
    image: "https://www.cocosin.com/cdn/shop/files/the-lily-off-shoulder-draped-tie-maxi-dress-4075420.png?v=1777391955&width=720",
    imageSource: "Official COCOSIN catalog",
    catalog: ["off-shoulder maxi", "polka dot midi", "draped dress"],
    swatch: "#73506c",
  },
  {
    name: "Gia Studios",
    styles: ["minimal", "gown", "feminine"],
    work: ["office", "event", "creative"],
    budget: "premium",
    age: ["25-34", "35-44", "45+"],
    strengths: "premium tailoring, sculptural basics, refined evening pieces",
    fitNote: "Prioritize exact shoulder and hem fit for the cleanest line.",
    pattern: "sculptural tailoring",
    storeUrl: "https://gia-studios.com/",
    image: "https://gia-studios.com/wp-content/uploads/2026/03/SS26-Homepage-copy-scaled.jpg",
    imageSource: "Official Gia Studios campaign",
    catalog: ["tailored blazer", "long-line dress", "structured bag"],
    swatch: "#202522",
  },
  {
    name: "IVY moda",
    styles: ["minimal", "feminine", "gown"],
    work: ["office", "event", "hybrid"],
    budget: "mid",
    age: ["25-34", "35-44", "45+"],
    strengths: "accessible office wear, dresses, coordinated separates",
    fitNote: "Good for building a practical Monday-to-Friday base.",
    pattern: "office-to-event polish",
    storeUrl: "https://ivymoda.com/",
    image: "https://cotton4u.vn/files/news/2026/06/01/d4e41606cd8e771d49b74af15e84c9d9.webp",
    imageSource: "Official IVY moda catalog",
    catalog: ["work dress", "blouse", "coordinated separates"],
    swatch: "#326b9a",
  },
  {
    name: "MARC Fashion",
    styles: ["feminine", "minimal"],
    work: ["office", "hybrid", "student"],
    budget: "accessible",
    age: ["18-24", "25-34", "35-44"],
    strengths: "feminine workwear, blouses, versatile casual dresses",
    fitNote: "Great for soft color stories and easy mix-and-match tops.",
    pattern: "feminine daily workwear",
    storeUrl: "https://marcfashion.vn/",
    image: "https://cdn.hstatic.net/themes/1000197303/1001389401/14/slideshow_1.jpg?v=1335",
    imageSource: "Official MARC Fashion campaign",
    catalog: ["soft blouse", "shirt dress", "office skirt"],
    swatch: "#d79a58",
  },
  {
    name: "DirtyCoins",
    styles: ["funky", "sporty"],
    work: ["creative", "student", "hybrid"],
    budget: "mid",
    age: ["18-24", "25-34"],
    strengths: "streetwear, oversized layers, graphic statement pieces",
    fitNote: "Balance oversized tops with sharper bottoms or short hems.",
    pattern: "oversized streetwear",
    storeUrl: "https://dirtycoins.vn/",
    image: "https://bizweb.dktcdn.net/100/369/010/products/truoc-compressed-2b8875bc-8be1-45ab-a329-ba0ef5109e31.jpg?v=1780303523743",
    imageSource: "Official DirtyCoins campaign",
    catalog: ["graphic tee", "cargo skirt", "statement jacket"],
    swatch: "#141414",
  },
  {
    name: "Coolmate",
    styles: ["sporty", "minimal"],
    work: ["hybrid", "student", "creative"],
    budget: "accessible",
    age: ["18-24", "25-34", "35-44"],
    strengths: "casual basics, active-friendly tees, simple layering",
    fitNote: "Use as your comfort layer, then elevate with a structured skirt.",
    pattern: "sporty comfort basics",
    storeUrl: "https://www.coolmate.me/",
    image: "https://n7media.coolmate.me/uploads/2026/05/27/gateway_banner_women2.jpg?aio=w-1069",
    imageSource: "Official Coolmate women catalog",
    catalog: ["clean tee", "polo knit", "zip jacket"],
    swatch: "#1d7a78",
  },
  {
    name: "SUBTLE & SIMPLE",
    styles: ["minimal", "feminine"],
    work: ["office", "hybrid", "creative"],
    budget: "mid",
    age: ["25-34", "35-44"],
    strengths: "contemporary minimal pieces with soft, thoughtful styling",
    fitNote: "Ideal for clean silhouettes with a warmer, less corporate mood.",
    pattern: "soft contemporary minimal",
    storeUrl: "https://subtle-simple.com/",
    image: "https://img.vietcetera.com/wp-content/uploads/2018/07/SubtleSimple_6.jpg",
    imageSource: "Vietcetera feature image",
    catalog: ["minimal dress", "relaxed shirt", "clean trousers"],
    swatch: "#b78d48",
  },
  {
    name: "DATT",
    styles: ["funky", "minimal", "gown"],
    work: ["creative", "event"],
    budget: "premium",
    age: ["18-24", "25-34", "35-44"],
    strengths: "fashion-forward shapes, cool-girl styling, editorial moments",
    fitNote: "Let one dramatic proportion lead and keep the rest restrained.",
    pattern: "editorial statement shape",
    storeUrl: "https://dattofficial.com/",
    image: "https://www.dattofficial.com/wp-content/uploads/2026/02/P5.jpg",
    imageSource: "Official DATT campaign",
    catalog: ["statement jacket", "asymmetric top", "event skirt"],
    swatch: "#a94d49",
  },
  {
    name: "Dear José",
    styles: ["feminine", "resort"],
    work: ["student", "hybrid", "creative"],
    budget: "mid",
    age: ["18-24", "25-34"],
    strengths: "romantic dresses, vacation pieces, playful feminine details",
    fitNote: "Works beautifully with sandals, soft bags, and light jewelry.",
    pattern: "romantic resort dress",
    storeUrl: "https://dearjose.com/",
    image: "https://i0.wp.com/mdj-01.nyc3.digitaloceanspaces.com/wp-content/uploads/2026/05/14140010/Home_Mobile.jpg?fit=1080%2C1350&ssl=1",
    imageSource: "Official Dear José catalog",
    catalog: ["romantic dress", "printed set", "soft cardigan"],
    swatch: "#d28ca2",
  },
  {
    name: "TU BY CATU",
    styles: ["feminine", "resort", "minimal"],
    work: ["student", "hybrid"],
    budget: "accessible",
    age: ["18-24", "25-34"],
    strengths: "soft tops, romantic sets, youthful feminine styling",
    fitNote: "Best when you want sweetness with a clean, wearable silhouette.",
    pattern: "soft romantic everyday",
    storeUrl: "https://tubycatu.com/",
    image: "https://cdn.hstatic.net/products/1000403671/11.05_belle_plaid_set-03_a9dc0d9f50f6457cb70e2e18f748f346.png",
    imageSource: "Official TU BY CATU catalog",
    catalog: ["plaid set", "lace top", "soft blouse"],
    swatch: "#c5923d",
  },
];

const formulas = {
  feminine: [
    "Puff-sleeve blouse + midi skirt + low slingbacks for a soft client meeting.",
    "Floral dress + cropped cardigan + pearl-toned accessories for weekend brunch.",
    "Silky camisole + straight trousers + ballet flats when you want softness without frill.",
  ],
  funky: [
    "Graphic tee + cargo skirt + platform sneakers for creative studio days.",
    "Oversized shirt + micro pleated skirt + bold bag for a streetwear-feminine balance.",
    "Statement jacket + simple tank + dark denim so the loud piece has room to work.",
  ],
  sporty: [
    "Clean tee + parachute pants + runner sneakers for errands and campus days.",
    "Polo knit + A-line skirt + sporty sandals for a polished casual mix.",
    "Zip jacket + ribbed dress + cap for an athletic base that still reads styled.",
  ],
  gown: [
    "Column dress + sculptural earrings + pointed heels for formal dinners.",
    "Corset-inspired top + fluid maxi skirt + metallic clutch for events.",
    "Tailored blazer over a slip dress when the venue is elegant but not black tie.",
  ],
  minimal: [
    "Sleeveless knit + wide-leg trousers + loafers for a strong office uniform.",
    "Crisp shirt + pencil skirt + compact tote for presentations.",
    "Boxy jacket + tank + straight jeans for hybrid work that still feels composed.",
  ],
  resort: [
    "Linen vest + relaxed shorts + leather sandals for warm-weather polish.",
    "Printed dress + woven bag + barely-there sandals for travel days.",
    "Loose shirt + bias skirt + slide sandals when you need breathable coverage.",
  ],
};

const paletteByStyle = {
  feminine: ["#c76e7e", "#466b57"],
  funky: ["#141414", "#c5923d"],
  sporty: ["#1d7a78", "#326b9a"],
  gown: ["#73506c", "#202522"],
  minimal: ["#466b57", "#d8c8b2"],
  resort: ["#b78d48", "#1d7a78"],
};

const styleLabel = {
  feminine: "Soft feminine",
  funky: "Funky street",
  sporty: "Sporty casual",
  gown: "Occasion gown",
  minimal: "Minimal office",
  resort: "Resort linen",
};

const form = document.querySelector("#styleForm");
const grid = document.querySelector("#recommendationGrid");
const mixList = document.querySelector("#mixList");
const brandTags = document.querySelector("#brandTags");
const storeFocus = document.querySelector("#storeFocus");
const closetTitle = document.querySelector("#closetTitle");
const scoreValue = document.querySelector("#scoreValue");
const previewTop = document.querySelector("#previewTop");
const previewBottom = document.querySelector("#previewBottom");
let focusedBrand = null;

function getProfile() {
  const gaps = [...document.querySelectorAll('fieldset input:checked')].map((input) => input.value);

  return {
    age: document.querySelector("#ageRange").value,
    style: document.querySelector("#style").value,
    work: document.querySelector("#workType").value,
    fit: document.querySelector("#fit").value,
    budget: document.querySelector("#budget").value,
    feedback: document.querySelector("#feedback").value.toLowerCase(),
    gaps,
  };
}

function scoreBrand(brand, profile) {
  let score = 42;
  if (brand.styles.includes(profile.style)) score += 26;
  if (brand.work.includes(profile.work)) score += 14;
  if (brand.age.includes(profile.age)) score += 8;
  if (brand.budget === profile.budget) score += 8;
  if (profile.feedback.includes("soft") && brand.styles.includes("feminine")) score += 5;
  if (profile.feedback.includes("meeting") && brand.work.includes("office")) score += 5;
  if (profile.feedback.includes("comfortable") || profile.feedback.includes("heat")) {
    if (["sporty", "resort", "minimal"].some((style) => brand.styles.includes(style))) score += 5;
  }
  if (profile.feedback.includes("tight") && profile.fit !== "body-skimming") score += 4;
  if (profile.gaps.includes("dress") && ["feminine", "gown", "resort"].some((style) => brand.styles.includes(style))) score += 4;
  if (profile.gaps.includes("tops") && brand.strengths.includes("tops")) score += 4;
  return Math.min(score, 99);
}

function recommend(profile) {
  return brands
    .map((brand) => ({ ...brand, score: scoreBrand(brand, profile) }))
    .sort((a, b) => b.score - a.score)
}

function cardForBrand(brand, profile) {
  const tags = [brand.budget, ...brand.styles.slice(0, 2), `${brand.score}% fit`];
  const why = `${brand.strengths}. ${brand.fitNote} ${fitAdvice(profile)}`;

  return `
    <article class="recommend-card">
      <div class="catalog-photo" style="--swatch: ${brand.swatch}">
        <img src="${brand.image}" alt="${brand.name} catalog mood" loading="lazy">
        <span>${brand.pattern}</span>
      </div>
      <div class="card-body">
        <div>
          <p class="brand-name">${brand.name}</p>
          <p class="brand-meta">${why}</p>
        </div>
        <div class="catalog-list" aria-label="${brand.name} catalog matches">
          ${brand.catalog.map((item) => `<span>${item}</span>`).join("")}
        </div>
        <p class="image-source">${brand.imageSource}</p>
      </div>
      <div class="pill-row">
        ${tags.map((tag) => `<span class="pill">${tag}</span>`).join("")}
        <a class="store-link" href="${brand.storeUrl}" target="_blank" rel="noreferrer">Visit store</a>
      </div>
    </article>
  `;
}

function renderStoreFocus(profile, rankedBrands) {
  const selected = focusedBrand
    ? rankedBrands.find((brand) => brand.name === focusedBrand)
    : rankedBrands[0];

  if (!selected) return;

  storeFocus.innerHTML = `
    <div class="focus-copy">
      <p class="eyebrow">Store focus</p>
      <h2>${selected.name} matches ${styleLabel[profile.style].toLowerCase()} at ${selected.score}%</h2>
      <p>${selected.pattern}: ${selected.catalog.join(", ")}.</p>
    </div>
    <div class="focus-meter" style="--score: ${selected.score}%">
      <span>${selected.score}</span>
      <small>pattern fit</small>
    </div>
  `;
}

function fitAdvice(profile) {
  const advice = {
    relaxed: "For virtual fitting, leave 4-8 cm ease around waist and hip.",
    tailored: "For virtual fitting, align shoulder seam and waist point first.",
    "body-skimming": "For virtual fitting, check side-view drape before buying.",
    modest: "For virtual fitting, test sleeve length, neckline depth, and sit coverage.",
  };
  return advice[profile.fit];
}

function renderMix(profile, topBrands) {
  const selected = formulas[profile.style].map((formula, index) => {
    const brand = topBrands[index % topBrands.length];
    return `
      <div class="mix-item">
        <span class="mix-number">${index + 1}</span>
        <p><strong>${brand.name} anchor:</strong> ${formula}</p>
      </div>
    `;
  });

  mixList.innerHTML = selected.join("");
}

function updatePreview(profile, topBrands) {
  const colors = paletteByStyle[profile.style];
  previewTop.style.background = topBrands[0]?.swatch || colors[0];
  previewBottom.style.background = colors[1];
}

function render() {
  const profile = getProfile();
  const rankedBrands = recommend(profile);
  const topBrands = focusedBrand
    ? rankedBrands.filter((brand) => brand.name === focusedBrand)
    : rankedBrands.slice(0, 3);
  const average = Math.round(topBrands.slice(0, 3).reduce((sum, brand) => sum + brand.score, 0) / 3);

  closetTitle.textContent = `${styleLabel[profile.style]} ${profile.work} capsule`;
  scoreValue.textContent = average;
  grid.innerHTML = topBrands.map((brand) => cardForBrand(brand, profile)).join("");
  renderStoreFocus(profile, rankedBrands);
  renderMix(profile, topBrands.length ? topBrands : rankedBrands.slice(0, 3));
  updatePreview(profile, topBrands.length ? topBrands : rankedBrands);
  brandTags.innerHTML = brands
    .slice(0, 12)
    .map((brand) => {
      const isActive = brand.name === focusedBrand;
      return `<button class="brand-pill${isActive ? " active" : ""}" type="button" aria-pressed="${isActive}" data-brand="${brand.name}">${brand.name}</button>`;
    })
    .join("");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  render();
});

form.addEventListener("input", render);
brandTags.addEventListener("click", (event) => {
  const button = event.target.closest("[data-brand]");
  if (!button) return;
  focusedBrand = focusedBrand === button.dataset.brand ? null : button.dataset.brand;
  render();
  storeFocus.scrollIntoView({ behavior: "smooth", block: "nearest" });
});
render();
