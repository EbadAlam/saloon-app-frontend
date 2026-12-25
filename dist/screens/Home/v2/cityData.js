"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
const CITY_DATA = {
  karachi: {
    subtitle: '185+ vetted salons & self-care houses across Clifton, DHA & PECHS',
    links: [{
      title: 'Silk Blowout & Gloss',
      area: 'Clifton Block 4',
      count: '34 studios'
    }, {
      title: 'Bridal Couture Makeup',
      area: 'DHA Phase 6',
      count: '28 studios'
    }, {
      title: 'Japanese Head Spa',
      area: 'Bath Island',
      count: '14 studios'
    }, {
      title: 'Gel-X & Nail Artistry',
      area: 'Zamzama',
      count: '41 studios'
    }, {
      title: 'Hydrafacial & Dermaplaning',
      area: 'PECHS',
      count: '22 studios'
    }, {
      title: 'Bespoke Barber & Fade',
      area: 'Khayaban-e-Ittehad',
      count: '19 studios'
    }, {
      title: 'Lash Lift & Brow Lamination',
      area: 'DHA Phase 5',
      count: '25 studios'
    }, {
      title: 'Hot Stone Aromatherapy',
      area: 'Tipu Sultan',
      count: '16 studios'
    }]
  },
  lahore: {
    subtitle: '160+ luxury beauty ateliers in Gulberg, DHA & Model Town',
    links: [{
      title: 'Signature Balayage',
      area: 'Gulberg III',
      count: '38 studios'
    }, {
      title: 'Mehndi & Barat Bridal Glam',
      area: 'DHA Phase 5',
      count: '31 studios'
    }, {
      title: 'Korean Glass Skin Facial',
      area: 'MM Alam Road',
      count: '24 studios'
    }, {
      title: 'Botanical Body Hammam',
      area: 'Model Town',
      count: '15 studios'
    }, {
      title: 'BIAB Builder Manicure',
      area: 'Johar Town',
      count: '29 studios'
    }, {
      title: 'Precision Men’s Grooming',
      area: 'Cavalry Ground',
      count: '21 studios'
    }, {
      title: 'Microblading & Brow Sculpt',
      area: 'DHA Phase 3',
      count: '18 studios'
    }, {
      title: 'Deep Tissue Recovery',
      area: 'Cantt',
      count: '12 studios'
    }]
  },
  islamabad: {
    subtitle: '95+ tranquil hillside spas & studios in F-6, F-7 & F-10',
    links: [{
      title: 'Keratin & Botanical Hair Spa',
      area: 'F-7 Markaz',
      count: '21 studios'
    }, {
      title: 'LED & Peptide Facials',
      area: 'F-6 Kohsar',
      count: '18 studios'
    }, {
      title: 'Soft Glam & Editorial Makeup',
      area: 'F-10',
      count: '16 studios'
    }, {
      title: 'Russian Manicure & Pedicure',
      area: 'E-11',
      count: '14 studios'
    }, {
      title: 'Couples Sanctuary Massage',
      area: 'Margalla Foothills',
      count: '9 studios'
    }, {
      title: 'Classic Shave & Beard Ritual',
      area: 'G-11',
      count: '17 studios'
    }, {
      title: 'Hybrid Lash Extensions',
      area: 'F-8',
      count: '13 studios'
    }, {
      title: 'Medspa Skin Rejuvenation',
      area: 'Blue Area',
      count: '11 studios'
    }]
  },
  dubai: {
    subtitle: '240+ editorial salons & wellness sanctuaries across Downtown, DIFC & Jumeirah',
    links: [{
      title: 'Moroccan Bath & Hammam',
      area: 'Jumeirah 1',
      count: '42 studios'
    }, {
      title: 'Dimensional Blonde Colour',
      area: 'DIFC',
      count: '36 studios'
    }, {
      title: 'Sculptural Buccal Facial',
      area: 'Downtown Dubai',
      count: '27 studios'
    }, {
      title: 'Chrome & Minimalist Nails',
      area: 'Dubai Marina',
      count: '54 studios'
    }, {
      title: 'Executive Grooming Lounge',
      area: 'Business Bay',
      count: '31 studios'
    }, {
      title: 'Evening & Red-Carpet Glam',
      area: 'Palm Jumeirah',
      count: '29 studios'
    }, {
      title: 'Brow Tint & Feathering',
      area: 'City Walk',
      count: '23 studios'
    }, {
      title: 'Lymphatic Drainage Spa',
      area: 'Al Wasl',
      count: '19 studios'
    }]
  },
  london: {
    subtitle: '310+ independent studios in Soho, Marylebone, Shoreditch & Kensington',
    links: [{
      title: 'Lived-In Colour & Trim',
      area: 'Marylebone',
      count: '62 studios'
    }, {
      title: 'Bio-Sculpture Nail Bar',
      area: 'Soho',
      count: '48 studios'
    }, {
      title: 'Bespoke Skin Clinic',
      area: 'South Kensington',
      count: '39 studios'
    }, {
      title: 'Holistic Gua Sha Facial',
      area: 'Notting Hill',
      count: '28 studios'
    }, {
      title: 'Savile-Style Barbering',
      area: 'Shoreditch',
      count: '44 studios'
    }, {
      title: 'Thermal Spa & Sauna Circuit',
      area: 'Covent Garden',
      count: '19 studios'
    }, {
      title: 'HD Brows & Lash Tint',
      area: 'Chelsea',
      count: '35 studios'
    }, {
      title: 'Editorial Bridal Trial',
      area: 'Mayfair',
      count: '24 studios'
    }]
  },
  sydney: {
    subtitle: '190+ sun-lit salons & holistic clinics in Paddington, Bondi & Surry Hills',
    links: [{
      title: 'Beachy Gloss & Foilayage',
      area: 'Bondi Beach',
      count: '46 studios'
    }, {
      title: 'Clean Beauty Gel Nails',
      area: 'Paddington',
      count: '34 studios'
    }, {
      title: 'Dermal Needling & Glow Peel',
      area: 'Surry Hills',
      count: '29 studios'
    }, {
      title: 'Remedial & Sports Massage',
      area: 'Double Bay',
      count: '27 studios'
    }, {
      title: 'Coastal Barber Collective',
      area: 'Newtown',
      count: '22 studios'
    }, {
      title: 'Brow Architecture & Lamination',
      area: 'Balmain',
      count: '25 studios'
    }, {
      title: 'Botanical Infrared Spa',
      area: 'Manly',
      count: '16 studios'
    }, {
      title: 'Natural Bridal Glow',
      area: 'Mosman',
      count: '18 studios'
    }]
  }
};
var _default = exports.default = CITY_DATA;