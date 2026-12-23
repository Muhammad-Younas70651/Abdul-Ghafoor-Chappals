/* Everything you may want to change is in this file. */

export const SHOP = {
  name: 'Abdul Ghafoor Chappal Maker',
  phone: '923431561608',          // WhatsApp number with country code
  phoneShown: '0343 1561608',
  instagram: 'https://www.instagram.com/abdulghafoorchappal',
  map: 'https://www.google.com/maps/search/?api=1&query=Abdul+Ghafoor+Chappal+Maker%2C+16+Ghafoor+Market%2C+Charsadda',
}

// Prices in rupees. null shows "Price on WhatsApp".
export const PRICES = {
  peshawari: null, sandal: null, leather: null, suede: null, panjedar: null, kaptaan: null,
}

export const COLOURS = {
  black: ['Black', '#1e1c1d'], brown: ['Brown', '#5c301b'], tan: ['Tan', '#a66c3a'],
  blue: ['Blue', '#20345e'], grey: ['Grey', '#8d7e72'],
}

// The first colour in "colours" is the default. Photos are public/images/<id>-<colour>.webp
export const PRODUCTS = [
  { id: 'peshawari', name: 'Peshawari Chappal', material: 'leather', tags: ['leather'], colours: ['black', 'brown'],
    description: 'Crossed front straps, a back strap and a squared toe in a polished finish.' },
  { id: 'sandal', name: 'Sandals', material: 'leather', tags: ['leather', 'sandals'], colours: ['grey', 'black', 'brown', 'blue'],
    description: 'Open-back slip-on with wide crossed straps and contrast stitching.' },
  { id: 'leather', name: 'Leather Chappal', material: 'leather', tags: ['leather'], colours: ['tan', 'black', 'brown'],
    description: 'Grained leather with stitched toe detailing and a sturdy sole.' },
  { id: 'suede', name: 'Suede Chappal', material: 'suede', tags: ['suede'], colours: ['black', 'brown'],
    description: 'Soft suede finished with glossy leather trim at the toe.' },
  { id: 'panjedar', name: 'Panjedar', material: 'leather', tags: ['leather'], colours: ['brown', 'black'],
    description: 'Smooth leather with the pointed Panjedar toe.' },
  { id: 'kaptaan', name: 'Kaptaan', material: 'suede', tags: ['suede'], colours: ['blue', 'black', 'brown'],
    description: 'Suede upper with a layered sole.' },
]

export const EXTRA_PRODUCTS = { shoes: 'Shoes', wallet: 'Wallet', open: 'Open chappal' }
export const SIZES = ['6', '7', '8', '9', '10', '11', '12']
