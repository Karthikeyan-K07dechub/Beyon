const MODELS = [
  {
    title: "Oval",
    description:
      "Same brilliance pattern as a round with 58 facets. With a more elongated, flattering silhouette, this cut has more visible presence. The first oval diamond in recorded history is the Koh-i-Noor Diamond.",
    note: "Looks larger for the same carat",
  },
  {
    title: "Half Moon",
    description:
      "Soft brilliance with 18-22 facets. Half-moons were designed to frame centre stones while maintaining light flow and balance. It is also called D-cut, because it's literally half a circle. They are quite revealing and so any inconsistency in facet alignment is visible.",
    note: "Flat edge & Curved pavilion alignment is visible.",
  },
  {
    title: "Heart",
    description:
      "High brilliance with 56-58 facets. It mirrors the universally recognised symbol of the heart - two rounded lobes meeting at a cleft, tapering to a point with protective V-prongs. The heart shape prioritises emotional impact over maximum face-up size.",
    note: "A symbolic variation of the pear",
  },
  {
    title: "Emerald",
    description:
      "50-58 step-cut facets arranged in parallel planes. Emerald cut chooses clarity and color over sparkle. It needs higher clarity grades than brilliant cuts as inclusions are not hidden. The large, open facets make it ideal for larger carat diamonds.",
    note: '"Hall of Mirrors" effect',
  },
  {
    title: "Princess",
    description:
      "Maximum brilliance in a square shape with 58 facets. A princess cut is a square shape with inverted pyramid pavilion for intense light return. Developed to deliver round-level brilliance in a square silhouette, while preserving more rough diamond during cutting.",
    note: "More sparkle than emerald",
  },
  {
    title: "Round",
    description:
      "Highest brilliance of all cuts with 57-58 precisely calculated facets. This was the first cut based on optical physics, not aesthetics. It boasts of circular symmetry and tight facet alignment that ensures uniform sparkle. This cut hides inclusions and colour better than any other cut.",
    note: "The Most Engineered Shape",
  },
  {
    title: "Pear",
    description:
      "A deliberate imbalance creates high brilliance with 56-58 facets. Also known as the teardrop diamond, the pear shape is often associated with tears of joy, elegance, and sweeping romance - making it a popular choice for sentimental pieces like engagement rings and anniversary gifts.",
    note: "Hybrid of round & marquise cuts",
  },
  {
    title: "Marquise",
    description:
      "58 triangular and kite-shaped facets. With a long, pointed silhouette, this cut maximizes perceived size per carat. Look closely and you'll see the shape resembles lips, eyes, or a small boat (also called Navette cut).",
    note: "A brilliant-style cut",
  },
];

document.addEventListener("DOMContentLoaded", () => {
  const elements = {
    title: document.getElementById("cutTitle"),
    description: document.getElementById("cutDescription"),
    note: document.getElementById("cutNote"),
    slider: document.querySelector(".cutsSwiper"),
    nextButton: document.querySelector(".cuts-next"),
    prevButton: document.querySelector(".cuts-prev"),
  };

  if (!elements.title || !elements.description || !elements.note || !elements.slider) {
    console.warn("Slider content elements or slider container not found.");
    return;
  }

  const renderModelContent = (index) => {
    const model = MODELS[index];

    if (!model) {
      console.warn(`No model found for index: ${index}`);
      return;
    }

    elements.title.textContent = model.title;
    elements.description.textContent = model.description;
    elements.note.textContent = model.note;
  };

  const swiper = new Swiper(elements.slider, {
    effect: "coverflow",
    loop: true,
    speed: 400,
    slidesPerView: "auto",
    centeredSlides: true,
    watchSlidesProgress: true,
    simulateTouch: true,
    observer: true,
    observeParents: true,
    spaceBetween: 30,

    navigation: {
      nextEl: elements.nextButton,
      prevEl: elements.prevButton,
    },

    coverflowEffect: {
      rotate: 0,
      stretch: 228,
      depth: 200,
      modifier: 2.5,
      slideShadows: false,
    },

    breakpoints: {
      0: {
        spaceBetween: 25,
        coverflowEffect: {
          rotate: 0,
          stretch: 110,
          depth: 140,
          modifier: 2.5,
          slideShadows: false,
        },
      },
      768: {
        spaceBetween: 2,
        coverflowEffect: {
          rotate: 0,
          stretch: 140,
          depth: 150,
          modifier: 2.5,
          slideShadows: false,
        },
      },
    },

    on: {
      init() {
        renderModelContent(this.realIndex);
      },
      slideChangeTransitionEnd() {
        renderModelContent(this.realIndex);
      },
    },
  });
});