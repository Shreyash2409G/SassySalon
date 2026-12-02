export interface Brand {
  short: string;
  name: string;
  desc: string;
  usedFor: string;
  note: string;
  logo?: string;
}

export const BRANDS: Brand[] = [
  {
    short: `L'O`,
    name: `L'Oréal Professionnel`,
    desc: `World-renowned haircare brand known for salon-grade colour, care and styling formulas.`,
    usedFor: `Hair Colour, Smoothening, Hair Spa`,
    note: `100% genuine, sourced from authorised distributors.`,
    logo: 'assets/images/Brands/loreal.png',
  },
  {
    short: 'We',
    name: 'Wella Professional',
    desc: 'Premium German haircare brand trusted for precise colour work and deep conditioning treatments.',
    usedFor: 'Hair Colour, Keratin, Hair Treatments',
    note: 'Original imported stock, never diluted.',
    logo: 'assets/images/Brands/Wella.png',
  },
  {
    short: 'Mx',
    name: 'Matrix',
    desc: 'Popular professional haircare range offering nourishing shampoos, masks and colour solutions.',
    usedFor: 'Hair Spa, Colour, Styling',
    note: 'Used across all our home-service hair rituals.',
    logo: 'assets/images/Brands/Matrics.png',
  },
  {
    short: 'O3+',
    name: 'O3+',
    desc: 'Dermatologist-approved Indian skincare brand specialising in facials and clinical-grade treatments.',
    usedFor: 'Facials, Skin Brightening, Clean-ups',
    note: 'Formulated for glowing, healthy skin.',
    logo: 'assets/images/Brands/O3+.png',
  },
  {
    short: 'Ri',
    name: 'Rica Wax',
    desc: 'Italian waxing brand known for its gentle, low-pain formulas suited to sensitive skin.',
    usedFor: 'Full Body Waxing, Facial Waxing',
    note: 'Smooth finish with minimal irritation.',
    logo: 'assets/images/Brands/Rica.png',
  },
  {
    short: 'KG',
    name: 'Korean Gel Wax',
    desc: 'Soft gel-based wax that lifts hair from the root while soothing the skin.',
    usedFor: 'Sensitive Area Waxing, Face Waxing',
    note: 'Gentle, painless and skin-friendly.',
    logo: 'assets/images/Brands/Korean.png',
  },
  {
    short: 'Lo',
    name: 'Lotus Professional',
    desc: 'Trusted Indian skincare brand offering herbal-infused facials and body treatments.',
    usedFor: 'Facials, Body Polishing, Skin Care',
    note: 'A blend of natural ingredients and modern skincare.',
    logo: 'assets/images/Brands/Lotus.png',
  },
  {
    short: 'AM',
    name: 'Aroma Magic',
    desc: 'Aromatherapy-based skincare brand known for its natural, essential-oil driven products.',
    usedFor: 'Facials, Aromatherapy, Skin Rejuvenation',
    note: 'Chemical-free, naturally derived formulas.',
    logo: 'assets/images/Brands/Aroma.png',
  },
  {
    short: 'RD',
    name: 'Raga Detan',
    desc: 'Popular de-tan range designed to remove sun tan and restore natural skin tone.',
    usedFor: 'De-Tan Treatments, Skin Brightening',
    note: 'Visible results from the very first session.',
    logo: 'assets/images/Brands/Raga.png',
  },
  {
    short: 'Bw',
    name: 'Brazilian Wax',
    desc: 'Specialised waxing technique for a thorough, long-lasting smooth finish.',
    usedFor: 'Brazilian Waxing',
    note: 'Performed with hygienic, single-use essentials.',
    logo: 'assets/images/Brands/Brazilian.png',
  },
  {
    short: 'Rf',
    name: 'Richfeel Facial',
    desc: 'Dermat-recommended facial range known for targeted, result-oriented skin treatments.',
    usedFor: 'Facials, Anti-Ageing, Skin Rejuvenation',
    note: 'Clinically formulated for visible glow.',
    logo: 'assets/images/Brands/Richfeel.png',
  },
];