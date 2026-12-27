// The case studies on the homepage, in homepage order, grouped by product
// as they are grouped there. Each case study ends with "More from <product>",
// listing the other studies in its group from this list. Reorder, add or
// remove a study here and those lists follow. A study left off the homepage
// is not listed here; it shows the group that matches its front-matter
// product, if any. The homepage markup is still written by hand, so keep
// the two in step.
//
// card is the thumbnail: the homepage card image, and how to crop it
// ("phone" bleeds off the bottom, "browser" off the right and bottom,
// "watch" sits centred).
module.exports = [
  { product: "Savewise", url: "/work/freelance/savewise/",
    card: { src: "src/_/images/work/freelance/savewise/card/phone.png", type: "phone" } },

  { product: "Foursquare Labs", url: "/work/foursquare/labs/hypertrending/",
    card: { src: "src/_/images/work/foursquare/labs/hypertrending/card/featured.png", type: "phone" } },

  { product: "Foursquare Swarm", url: "/work/foursquare/swarm/saved-places/",
    card: { src: "src/_/images/work/foursquare/swarm/saved-places/card/featured.png", type: "phone" } },
  { product: "Foursquare Swarm", url: "/work/foursquare/swarm/search/",
    card: { src: "src/_/images/work/foursquare/swarm/search/card/featured.png", type: "phone" } },
  { product: "Foursquare Swarm", url: "/work/foursquare/swarm/venue-page/",
    card: { src: "src/_/images/work/foursquare/swarm/venue-page/card/featured.png", type: "phone" } },
  { product: "Foursquare Swarm", url: "/work/foursquare/swarm/pci-cards/",
    card: { src: "src/_/images/work/foursquare/swarm/pci-cards/card/01.png", type: "phone" } },
  { product: "Foursquare Swarm", url: "/work/foursquare/swarm/website/",
    card: { src: "src/_/images/work/foursquare/swarm/website/card/featured.png", type: "browser" } },
  { product: "Foursquare Swarm", url: "/work/foursquare/swarm/apple-watch/",
    card: { src: "src/_/images/work/foursquare/swarm/apple-watch/card/featured.png", type: "watch" } },

  { product: "Foursquare City Guide", url: "/work/foursquare/city-guide/search-filtering/",
    card: { src: "src/_/images/work/foursquare/city-guide/search-filtering/card/featured.png", type: "phone" } },
  { product: "Foursquare City Guide", url: "/work/foursquare/city-guide/add-edit-flow/",
    card: { src: "src/_/images/work/foursquare/city-guide/add-edit-flow/card/featured.png", type: "phone" } },
  { product: "Foursquare City Guide", url: "/work/foursquare/city-guide/opinionator/",
    card: { src: "src/_/images/work/foursquare/city-guide/opinionator/card/01.png", type: "phone" } },
  { product: "Foursquare City Guide", url: "/work/foursquare/city-guide/summaries/",
    card: { src: "src/_/images/work/foursquare/city-guide/summaries/card/featured.png", type: "phone" } },
  { product: "Foursquare City Guide", url: "/work/foursquare/web/touch-pages/",
    card: { src: "src/_/images/work/foursquare/web/touch-pages/card/featured.png", type: "phone" } },
];
