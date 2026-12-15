// One entry per piece. Images live in public/works/ (web-sized copies; full-size originals are in /originals).
//
// Fill in what you know — anything left out is simply hidden on the site:
//   year:   2025
//   size:   '30 × 40 cm'  or  '12 × 16 in'
//   price:  '$1,200'      (only shown when status is 'available')
//   status: 'available' | 'sold' | 'commission' | 'nfs' (not for sale)
//   note:   a sentence or two shown in the popup
//   featured: true        (the piece shown large at the top of the home page)
export const works = [
  // Portraits
  { id: 'crissy', title: 'Crissy', series: 'Portraits', medium: 'Oil', image: '/works/crissy.jpg', status: 'nfs', featured: true },
  { id: 'cam', title: 'Cam', series: 'Portraits', medium: 'Oil', year: 2025, status: 'nfs', image: '/works/cam.jpg' },
  { id: 'dad', title: 'Dad', series: 'Portraits', medium: 'Oil sketch', status: 'nfs', image: '/works/dad.jpg' },

  // Animals
  { id: 'german-shepherd', title: 'German Shepherd', series: 'Animals', status: 'available', medium: 'Oil', year: 2025, image: '/works/german-shepherd.jpg' },
  { id: 'springer-spaniel', title: 'Springer with Ball', status: 'nfs', series: 'Animals', medium: 'Oil', year: 2025, image: '/works/springer-spaniel.jpg' },
  { id: 'dove', title: 'Dove - all prima', status: 'available', series: 'Animals', medium: 'Oil', image: '/works/dove_alla_prima.jpg' },
  { id: 'ibizan-hound', title: 'Ibizan Hound', status: 'nfs', series: 'Animals', medium: 'Oil', image: '/works/ibizan-hound.jpg' },
  { id: 'pit', title: 'Pitt', series: 'Animals', status: 'nfs', medium: 'Oil', image: '/works/pit.jpg' },
  { id: 'luna', title: 'Luna', series: 'Animals', status: 'nfs', medium: 'Oil', year: 2025, image: '/works/luna.jpg' },
  { id: 'corgi', title: 'Corgi', series: 'Animals', status: 'available', medium: 'Oil', year: 2025, image: '/works/corgi.jpg' },
  { id: 'yorkie', title: 'Yorki', series: 'Animals', status: 'available', medium: 'Oil', year: 2025, image: '/works/yorkie.jpg' },
  { id: 'border-collie', title: 'Border Collie', status: 'available', series: 'Animals', medium: 'Oil', image: '/works/border-collie.jpg' },
  { id: 'wolf', title: 'Wolf - all prima', status: 'available', series: 'Animals', medium: 'Oil', image: '/works/wolf.jpg' },
  { id: 'chocolate-lab', title: 'Gretchen’s Lab', status: 'nfs', series: 'Animals', medium: 'Oil', year: 2025, image: '/works/chocolate-lab.jpg' },
  { id: 'boston-terrier', title: 'Boston Terrier', status: 'nfs', series: 'Animals', medium: 'Oil', image: '/works/boston-terrier.jpg' },
  { id: 'horse', title: 'Horse', series: 'Animals', status: 'sold', medium: 'Oil', image: '/works/horse.jpg' },
  { id: 'golden-retriever', title: 'Golden Retriever', status: 'nfs', series: 'Animals', medium: 'Oil', image: '/works/golden-retriever.jpg' },

  // Still life
  { id: 'bells', title: 'Bells', series: 'Still life', medium: 'Oil', status: 'sold', image: '/works/bells.jpg' },
  { id: 'apples', title: 'Apples with Green Bottle', series: 'Still life', status: 'nfs', medium: 'Oil', image: '/works/apples.jpg' },
  { id: 'grapes-and-bowl', title: 'Grapes and Brass Bowl', series: 'Still life', status: 'nfs', medium: 'Oil', image: '/works/grapes-and-bowl.jpg' },
  { id: 'pitcher-with-wheat', title: 'Pitcher with Wheat', series: 'Still life', status: 'nfs', medium: 'Oil', image: '/works/pitcher-with-wheat.jpg' },
  { id: 'peonies', title: 'Peonies', series: 'Still life', status: 'available', medium: 'Oil', image: '/works/peonies.jpg' },


  // Drawings
  { id: 'little-girl', title: 'Girl, Looking Down', series: 'Drawings', status: 'nfs', medium: 'Graphite', image: '/works/little-girl.jpg' },
  { id: 'charcoal-dog', title: 'Cane Corso', series: 'Drawings', status: 'nfs', medium: 'Charcoal', image: '/works/charcoal-dog.jpg' },
  { id: 'molly', title: 'Molly', series: 'Drawings', medium: 'Graphite', status: 'nfs', image: '/works/molly.jpg' },
  { id: 'portrait-study', title: 'Portrait Study', series: 'Drawings', status: 'nfs', medium: 'Charcoal', image: '/works/portrait-study.jpg' },
  { id: 'jesse', title: 'Jesse & Tank(s)', series: 'Drawings', status: 'nfs', medium: 'Charcoal', image: '/works/jesse.jpg' },

  // Murals
  { id: 'sumo-mural', title: 'Sumo Wrestlers', series: 'Murals', medium: 'Chalk Pastel', image: '/works/sumo-mural.jpg' },
  { id: 'deutschland-meats-mural', title: 'Deutschland Meats', series: 'Murals', medium: 'Paint', image: '/works/deutschland-meats-mural.jpg' },
]
