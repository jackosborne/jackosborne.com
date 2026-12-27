// The work on the homepage, in homepage order, grouped by product.
//
// This one list drives:
// - the homepage: each product's header, then its case-study cards;
// - "More case studies from <product>" at the end of each case study, which
//   lists the other studies in the same product (with a thumbnail).
//
// To reorder, add or remove a case study, edit the studies below. A case
// study left out of this list stays published but isn't on the homepage;
// at its end it shows the product matching its front-matter `product`.
//
// Each study's `layout` picks its homepage card:
//   "phone"        one phone, full width of the row
//   "phone-half"   one phone, half width
//   "device-row"   three phones side by side (images 01–03)
//   "watch-half"   Apple Watch, half width
//   "browser-half" browser screenshot, half width
//   "split-stage"  laptop and phone together (Savewise)
// `images` are the card images in src/_/images/work/…/card/.

const img = (path) => `src/_/images/work/${path}`;

const products = [
  {
    key: "savewise",
    name: "Savewise",
    shortName: "Savewise",
    logo: "/_/images/work/freelance/savewise/_logo.png",
    timeline: "2026",
    description:
      "A rewards platform that helps people earn more cashback, miles and points by bringing together shopping portals, card-linked offers and loyalty programmes in a single experience.",
    studies: [
      {
        url: "/work/freelance/savewise/",
        title: "Savewise",
        layout: "split-stage",
        images: [img("freelance/savewise/card/laptop.png"), img("freelance/savewise/card/phone.png")],
      },
    ],
  },
  {
    key: "labs",
    name: "Foursquare Labs",
    shortName: "FSQ Labs",
    logo: "/_/images/work/foursquare/labs/_logo.png",
    timeline: "2019–2021",
    description:
      "An innovation team focused on exploring emerging technologies, rapidly prototyping new product concepts, and shaping the future of location-based experiences.",
    studies: [
      {
        url: "/work/foursquare/labs/hypertrending/",
        title: "Hypertrending",
        layout: "phone",
        images: [img("foursquare/labs/hypertrending/card/featured.png")],
      },
    ],
  },
  {
    key: "swarm",
    name: "Foursquare Swarm",
    shortName: "FSQ Swarm",
    logo: "/_/images/work/foursquare/swarm/_logo.png",
    timeline: "2017–2019",
    description:
      "A location-sharing app that lets people check in, share where they are with friends, and build a personal timeline of the places they've visited and experiences they've collected over time.",
    studies: [
      {
        url: "/work/foursquare/swarm/saved-places/",
        title: "Saved Places",
        layout: "phone",
        images: [img("foursquare/swarm/saved-places/card/featured.png")],
      },
      {
        url: "/work/foursquare/swarm/search/",
        title: "Search",
        layout: "phone-half",
        images: [img("foursquare/swarm/search/card/featured.png")],
      },
      {
        url: "/work/foursquare/swarm/venue-page/",
        title: "Venue Page",
        layout: "phone-half",
        images: [img("foursquare/swarm/venue-page/card/featured.png")],
      },
      {
        url: "/work/foursquare/swarm/pci-cards/",
        title: "PCI Cards",
        layout: "device-row",
        images: [
          img("foursquare/swarm/pci-cards/card/01.png"),
          img("foursquare/swarm/pci-cards/card/02.png"),
          img("foursquare/swarm/pci-cards/card/03.png"),
        ],
      },
      {
        url: "/work/foursquare/swarm/website/",
        title: "Website",
        layout: "browser-half",
        images: [img("foursquare/swarm/website/card/featured.png")],
      },
      {
        url: "/work/foursquare/swarm/apple-watch/",
        title: "Apple Watch",
        layout: "watch-half",
        images: [img("foursquare/swarm/apple-watch/card/featured.png")],
      },
    ],
  },
  {
    key: "city-guide",
    name: "Foursquare City Guide",
    shortName: "FSQ City Guide",
    logo: "/_/images/work/foursquare/city-guide/_logo.png",
    timeline: "2012–2017",
    description:
      "A local search and discovery app that helps people find personalised recommendations for places to eat, drink, shop and explore based on their location, tastes and previous experiences.",
    studies: [
      {
        url: "/work/foursquare/city-guide/search-filtering/",
        title: "Search Filtering",
        layout: "phone",
        images: [img("foursquare/city-guide/search-filtering/card/featured.png")],
      },
      {
        url: "/work/foursquare/city-guide/add-edit-flow/",
        title: "Add & Edit Flow",
        label: "Add and Edit Flow",
        layout: "phone",
        images: [img("foursquare/city-guide/add-edit-flow/card/featured.png")],
      },
      {
        url: "/work/foursquare/city-guide/opinionator/",
        title: "Opinionator",
        layout: "device-row",
        images: [
          img("foursquare/city-guide/opinionator/card/01.png"),
          img("foursquare/city-guide/opinionator/card/02.png"),
          img("foursquare/city-guide/opinionator/card/03.png"),
        ],
      },
      {
        url: "/work/foursquare/city-guide/summaries/",
        title: "Summaries",
        layout: "phone-half",
        images: [img("foursquare/city-guide/summaries/card/featured.png")],
      },
      {
        url: "/work/foursquare/web/touch-pages/",
        title: "Touch Pages",
        layout: "phone-half",
        images: [img("foursquare/web/touch-pages/card/featured.png")],
      },
    ],
  },
];

// The thumbnail at the end of a case study: which card image, and how to crop
// it ("phone" bleeds off the bottom, "browser" off the right and bottom,
// "watch" sits centred).
const thumbnail = (study) => {
  if (study.layout === "watch-half") return { src: study.images[0], type: "watch" };
  if (study.layout === "browser-half") return { src: study.images[0], type: "browser" };
  if (study.layout === "split-stage") return { src: study.images[1], type: "phone" };
  return { src: study.images[0], type: "phone" };
};

// Every study, flattened, with its product name and thumbnail.
const studies = products.flatMap((product) =>
  product.studies.map((study) => ({
    ...study,
    product: product.name,
    card: thumbnail(study),
  })),
);

module.exports = { products, studies };
