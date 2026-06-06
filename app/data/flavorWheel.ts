export interface FlavorNode {
  id: string
  label: string
  color: string
  children?: FlavorNode[]
}

export const flavorTree: FlavorNode[] = [
  {
    id: "floral",
    label: "Floral",
    color: "#da1d25",
    children: [
      {
        id: "floral-floral",
        label: "Floral",
        color: "#db4979",
        children: [
          { id: "floral-floral-chamomile", label: "Chamomile", color: "#f29a28" },
          { id: "floral-floral-rose", label: "Rose", color: "#f06277" },
          { id: "floral-floral-jasmine", label: "Jasmine", color: "#fbf0d8" },
        ],
      },
    ],
  },
  {
    id: "fruity",
    label: "Fruity",
    color: "#e04b30",
    children: [
      {
        id: "fruity-berry",
        label: "Berry",
        color: "#d11f41",
        children: [
          { id: "fruity-berry-blackberry", label: "Blackberry", color: "#301314" },
          { id: "fruity-berry-raspberry", label: "Raspberry", color: "#d41e45" },
          { id: "fruity-berry-blueberry", label: "Blueberry", color: "#5b63a6" },
          { id: "fruity-berry-strawberry", label: "Strawberry", color: "#eb3844" },
        ],
      },
      {
        id: "fruity-dried-fruit",
        label: "Dried fruit",
        color: "#c93f2b",
        children: [
          { id: "fruity-dried-fruit-raisin", label: "Raisin", color: "#8b2e3e" },
          { id: "fruity-dried-fruit-prune", label: "Prune", color: "#893a4c" },
        ],
      },
      {
        id: "fruity-other-fruit",
        label: "Other fruit",
        color: "#e45435",
        children: [
          { id: "fruity-other-fruit-coconut", label: "Coconut", color: "#ce763b" },
          { id: "fruity-other-fruit-cherry", label: "Cherry", color: "#e12b38" },
          { id: "fruity-other-fruit-pomegranate", label: "Pomegranate", color: "#de1f2a" },
          { id: "fruity-other-fruit-pineapple", label: "Pineapple", color: "#f28522" },
          { id: "fruity-other-fruit-grape", label: "Grape", color: "#85a756" },
          { id: "fruity-other-fruit-apple", label: "Apple", color: "#4ca550" },
          { id: "fruity-other-fruit-peach", label: "Peach", color: "#f47b59" },
          { id: "fruity-other-fruit-pear", label: "Pear", color: "#c5af34" },
        ],
      },
      {
        id: "fruity-citrus-fruit",
        label: "Citrus fruit",
        color: "#f18428",
        children: [
          { id: "fruity-citrus-fruit-grapefruit", label: "Grapefruit", color: "#ee5c35" },
          { id: "fruity-citrus-fruit-orange", label: "Orange", color: "#f36e24" },
          { id: "fruity-citrus-fruit-lemon", label: "Lemon", color: "#fde404" },
          { id: "fruity-citrus-fruit-lime", label: "Lime", color: "#7bb241" },
        ],
      },
    ],
  },
  {
    id: "sour-fermented",
    label: "Sour/Fermented",
    color: "#dfb212",
    children: [
      {
        id: "sour-fermented-sour",
        label: "Sour",
        color: "#e2b714",
        children: [
          { id: "sour-fermented-sour-aromatics", label: "Sour aromatics", color: "#96a93b" },
          { id: "sour-fermented-sour-acetic-acid", label: "Acetic acid", color: "#8da238" },
          { id: "sour-fermented-sour-butyric-acid", label: "Butyric acid", color: "#d0b641" },
          { id: "sour-fermented-sour-isovaleric-acid", label: "Isovaleric acid", color: "#87b054" },
          { id: "sour-fermented-sour-citric-acid", label: "Citric acid", color: "#f8ec00" },
          { id: "sour-fermented-sour-malic-acid", label: "Malic acid", color: "#c4c311" },
        ],
      },
      {
        id: "sour-fermented-alcohol-fermented",
        label: "Alcohol/Fermented",
        color: "#9b823b",
        children: [
          { id: "sour-fermented-alcohol-winey", label: "Winey", color: "#812046" },
          { id: "sour-fermented-alcohol-whiskey", label: "Whiskey", color: "#9d492e" },
          { id: "sour-fermented-alcohol-fermented", label: "Fermented", color: "#86682b" },
          { id: "sour-fermented-alcohol-overripe", label: "Overripe", color: "#7f532a" },
        ],
      },
    ],
  },
  {
    id: "green-vegetative",
    label: "Green/Vegetative",
    color: "#148a43",
    children: [
      { id: "green-vegetative-olive-oil", label: "Olive oil", color: "#8fa83a" },
      { id: "green-vegetative-raw", label: "Raw", color: "#6b953a" },
      {
        id: "green-vegetative-green-vegetative",
        label: "Green/Vegetative",
        color: "#3aa053",
        children: [
          { id: "green-vegetative-gv-under-ripe", label: "Under-ripe", color: "#92b536" },
          { id: "green-vegetative-gv-peapod", label: "Peapod", color: "#47a14e" },
          { id: "green-vegetative-gv-fresh", label: "Fresh", color: "#26ae66" },
          { id: "green-vegetative-gv-dark-green", label: "Dark green", color: "#006f3b" },
          { id: "green-vegetative-gv-vegetative", label: "Vegetative", color: "#3fba72" },
          { id: "green-vegetative-gv-hay-like", label: "Hay-like", color: "#8ebb47" },
          { id: "green-vegetative-gv-herb-like", label: "Herb-like", color: "#65b444" },
        ],
      },
      { id: "green-vegetative-beany", label: "Beany", color: "#578b70" },
    ],
  },
  {
    id: "other",
    label: "Other",
    color: "#009eb5",
    children: [
      {
        id: "other-papery-musty",
        label: "Papery/Musty",
        color: "#9fb3b6",
        children: [
          { id: "other-papery-musty-stale", label: "Stale", color: "#8b9095" },
          { id: "other-papery-musty-cardboard", label: "Cardboard", color: "#ab9677" },
          { id: "other-papery-musty-papery", label: "Papery", color: "#e7e4d2" },
          { id: "other-papery-musty-woody", label: "Woody", color: "#7f6443" },
          { id: "other-papery-musty-moldy-damp", label: "Moldy/Damp", color: "#999665" },
          { id: "other-papery-musty-musty-dusty", label: "Musty/Dusty", color: "#a48455" },
          { id: "other-papery-musty-musty-earthy", label: "Musty/Earthy", color: "#8b7549" },
          { id: "other-papery-musty-animalic", label: "Animalic", color: "#9d8065" },
          { id: "other-papery-musty-meaty-brothy", label: "Meaty/Brothy", color: "#c17871" },
          { id: "other-papery-musty-phenolic", label: "Phenolic", color: "#db7181" },
        ],
      },
      {
        id: "other-chemical",
        label: "Chemical",
        color: "#72bdd4",
        children: [
          { id: "other-chemical-bitter", label: "Bitter", color: "#a1abae" },
          { id: "other-chemical-salty", label: "Salty", color: "#c7d2d6" },
          { id: "other-chemical-medicinal", label: "Medicinal", color: "#69a0b0" },
          { id: "other-chemical-petroleum", label: "Petroleum", color: "#0094b8" },
          { id: "other-chemical-skunky", label: "Skunky", color: "#59666f" },
          { id: "other-chemical-rubber", label: "Rubber", color: "#111215" },
        ],
      },
    ],
  },
  {
    id: "roasted",
    label: "Roasted",
    color: "#cb4b34",
    children: [
      { id: "roasted-pipe-tobacco", label: "Pipe tobacco", color: "#cca45c" },
      { id: "roasted-tobacco", label: "Tobacco", color: "#dca75a" },
      {
        id: "roasted-burnt",
        label: "Burnt",
        color: "#af754d",
        children: [
          { id: "roasted-burnt-acrid", label: "Acrid", color: "#b19a3b" },
          { id: "roasted-burnt-ashy", label: "Ashy", color: "#828a86" },
          { id: "roasted-burnt-smoky", label: "Smoky", color: "#665d4b" },
          { id: "roasted-burnt-brown-roast", label: "Brown, Roast", color: "#815332" },
        ],
      },
      {
        id: "roasted-cereal",
        label: "Cereal",
        color: "#d49a46",
        children: [
          { id: "roasted-cereal-grain", label: "Grain", color: "#b7865c" },
          { id: "roasted-cereal-malt", label: "Malt", color: "#e69a53" },
        ],
      },
    ],
  },
  {
    id: "spices",
    label: "Spices",
    color: "#a8223d",
    children: [
      { id: "spices-pungent", label: "Pungent", color: "#6f3844" },
      { id: "spices-pepper", label: "Pepper", color: "#cc303e" },
      {
        id: "spices-brown-spice",
        label: "Brown spice",
        color: "#a03c46",
        children: [
          { id: "spices-brown-spice-anise", label: "Anise", color: "#c99351" },
          { id: "spices-brown-spice-nutmeg", label: "Nutmeg", color: "#7f2e34" },
          { id: "spices-brown-spice-cinnamon", label: "Cinnamon", color: "#df6a36" },
          { id: "spices-brown-spice-clove", label: "Clove", color: "#9d6a46" },
        ],
      },
    ],
  },
  {
    id: "nutty-cocoa",
    label: "Nutty/Cocoa",
    color: "#9a744b",
    children: [
      {
        id: "nutty-cocoa-nutty",
        label: "Nutty",
        color: "#c8824f",
        children: [
          { id: "nutty-cocoa-nutty-peanuts", label: "Peanuts", color: "#d59b2d" },
          { id: "nutty-cocoa-nutty-hazelnut", label: "Hazelnut", color: "#9f602b" },
          { id: "nutty-cocoa-nutty-almond", label: "Almond", color: "#d1976a" },
        ],
      },
      {
        id: "nutty-cocoa-cocoa",
        label: "Cocoa",
        color: "#a86440",
        children: [
          { id: "nutty-cocoa-cocoa-chocolate", label: "Chocolate", color: "#5e3b23" },
          { id: "nutty-cocoa-cocoa-dark-chocolate", label: "Dark chocolate", color: "#371f11" },
        ],
      },
    ],
  },
  {
    id: "sweet",
    label: "Sweet",
    color: "#e33f52",
    children: [
      {
        id: "sweet-brown-sugar",
        label: "Brown sugar",
        color: "#cc5442",
        children: [
          { id: "sweet-brown-sugar-molasses", label: "Molasses", color: "#381c0d" },
          { id: "sweet-brown-sugar-maple-syrup", label: "Maple syrup", color: "#9c351f" },
          { id: "sweet-brown-sugar-caramelized", label: "Caramelized", color: "#d7722b" },
          { id: "sweet-brown-sugar-honey", label: "Honey", color: "#ea8c35" },
        ],
      },
      { id: "sweet-vanilla", label: "Vanilla", color: "#f88b77" },
      { id: "sweet-vanillin", label: "Vanillin", color: "#f47872" },
      { id: "sweet-overall-sweet", label: "Overall sweet", color: "#e55269" },
      {
        id: "sweet-sweet-aromatics",
        label: "Sweet Aromatics",
        color: "#ad3e50",
        children: [{ id: "sweet-sweet-aromatics-black-tea", label: "Black Tea", color: "#7c444f" }],
      },
    ],
  },
]
