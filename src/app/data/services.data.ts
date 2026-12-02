export interface ServiceItem {
  name: string;
  icon: string;
  desc: string;
  benefits: string[];
  duration: string;
  price: string;
}

export interface ServiceCategory {
  key: string;
  label: string;
  icon: string;
  desc: string;
  items: ServiceItem[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    key: 'hair', label: 'Hair', icon: '💇',
    desc: 'From quick trims to deep repair rituals — hair care handled with expert technique.',
    items: [
      { name: 'Hair Cut (Women)', icon: '💇', desc: 'Precision cut tailored to your face shape.', benefits: ['Fresh, low-maintenance shape', 'Split-end removal'], duration: '30–45 min', price: '₹ ---' },
      { name: 'Hair Wash', icon: '🚿', desc: 'Cleansing wash with premium shampoo.', benefits: ['Removes buildup', 'Scalp refresh'], duration: '15–20 min', price: '₹ ---' },
      { name: 'Hair Spa', icon: '🧖‍♀️', desc: 'Deep-conditioning ritual for damaged hair.', benefits: ['Restores shine', 'Reduces frizz'], duration: '45–60 min', price: '₹ ---' },
      { name: 'Hair Coloring', icon: '🎨', desc: 'Global or root-touch-up color service.', benefits: ['Long-lasting tone', 'Grey coverage'], duration: '60–120 min', price: '₹ ---' },
      { name: 'Hair Straightening', icon: '💫', desc: 'Smooth, sleek straight finish.', benefits: ['Frizz-free for months', 'Shiny finish'], duration: '90–150 min', price: '₹ ---' },
      { name: 'Hair Smoothening', icon: '🌊', desc: 'Gentle smoothing for manageable hair.', benefits: ['Softer texture', 'Less frizz'], duration: '90–150 min', price: '₹ ---' },
      { name: 'Keratin Treatment', icon: '✨', desc: 'Protein treatment for strength & shine.', benefits: ['Repairs damage', 'Long-term smoothness'], duration: '120–180 min', price: '₹ ---' },
      { name: 'Blow Dry', icon: '💨', desc: 'Salon-finish blow dry styling.', benefits: ['Volume & bounce', 'Event-ready'], duration: '20–30 min', price: '₹ ---' },
      { name: 'Hair Styling', icon: '👗', desc: 'Occasion-based styling & updos.', benefits: ['Custom look', 'Long hold'], duration: '30–60 min', price: '₹ ---' },
      { name: 'Hair Trim', icon: '✂️', desc: 'Light trim to maintain hair health.', benefits: ['Removes split ends', 'Keeps shape'], duration: '20–30 min', price: '₹ ---' },
      { name: 'Deep Conditioning Treatment', icon: '🧴', desc: 'Intensive moisture treatment.', benefits: ['Deep hydration', 'Softer strands'], duration: '30–45 min', price: '₹ ---' },
    ],
  },
  {
    key: 'skin', label: 'Skin & Facial', icon: '✨',
    desc: 'Facials and skin treatments to cleanse, brighten and restore your natural glow.',
    items: [
      { name: 'Basic Facial', icon: '🧖', desc: 'Gentle cleansing facial for everyday glow.', benefits: ['Deep clean', 'Relaxing'], duration: '40–50 min', price: '₹ ---' },
      { name: 'Gold Facial', icon: '🌟', desc: 'Brightening facial with gold-infused product.', benefits: ['Radiant glow', 'Anti-dullness'], duration: '45–60 min', price: '₹ ---' },
      { name: 'Diamond Facial', icon: '💎', desc: 'Premium exfoliating & brightening facial.', benefits: ['Even tone', 'Smoother skin'], duration: '60 min', price: '₹ ---' },
      { name: 'Fruit Facial', icon: '🍓', desc: 'Natural fruit-extract facial.', benefits: ['Gentle refresh', 'Suits sensitive skin'], duration: '40 min', price: '₹ ---' },
      { name: 'De-Tan Treatment', icon: '☀️', desc: 'Removes sun tan & restores tone.', benefits: ['Even skin tone', 'Instant brightness'], duration: '30–40 min', price: '₹ ---' },
      { name: 'Cleanup', icon: '🧼', desc: 'Quick refresh cleanup for everyday skin.', benefits: ['Unclogs pores', 'Fresh finish'], duration: '25–30 min', price: '₹ ---' },
      { name: 'Bleach', icon: '🌸', desc: 'Skin brightening bleach treatment.', benefits: ['Even tone', 'Reduced tan'], duration: '20 min', price: '₹ ---' },
      { name: 'Anti-Aging Facial', icon: '🌿', desc: 'Firming facial for mature skin.', benefits: ['Reduces fine lines', 'Boosts elasticity'], duration: '50–60 min', price: '₹ ---' },
      { name: 'Whitening Facial', icon: '🤍', desc: 'Tone-brightening facial treatment.', benefits: ['Brighter complexion', 'Smoother texture'], duration: '45–60 min', price: '₹ ---' },
      { name: 'Hydrafacial', icon: '💧', desc: 'Deep hydration & cleansing facial.', benefits: ['Instant glow', 'Deep hydration'], duration: '45–60 min', price: '₹ ---' },
      { name: 'Korean facial', icon: '💧', desc: 'Advanced Korean skincare facial for radiant, glass-like skin with deep hydration and nourishment.', benefits: ['Glass skin glow','Deep hydration','Brightens complexion','Improves skin texture'], duration: '45–60 min', price: '₹ ---' },],
  },
  {
    key: 'makeup', label: 'Makeup', icon: '💄',
    desc: 'Party-ready makeup, styled to suit your features and the occasion.',
    items: [
      { name: 'Party Makeup', icon: '💄', desc: 'Glam makeup for parties & events.', benefits: ['Long-lasting finish', 'Camera-ready'], duration: '60–90 min', price: '₹ ---' },
    ],
  },
  {
    key: 'waxing', label: 'Waxing', icon: '🍯',
    desc: 'Smooth, gentle hair removal — including rica and chocolate wax options.',
    items: [
      { name: 'Full Arms Waxing', icon: '🍯', desc: 'Smooth arm hair removal.', benefits: ['Smooth for weeks', 'Gentle formula'], duration: '20–25 min', price: '₹ ---' },
      { name: 'Full Legs Waxing', icon: '🍯', desc: 'Smooth leg hair removal.', benefits: ['Even smoothness', 'Quick service'], duration: '30–40 min', price: '₹ ---' },
      { name: 'Underarms Waxing', icon: '🍯', desc: 'Quick underarm hair removal.', benefits: ['Fast & gentle', 'Long-lasting'], duration: '10 min', price: '₹ ---' },
      { name: 'Full Body Waxing', icon: '🍯', desc: 'Complete body hair removal.', benefits: ['Full smoothness', 'Salon hygiene'], duration: '90–120 min', price: '₹ ---' },
      { name: 'Bikini Waxing', icon: '🍯', desc: 'Precise, gentle bikini line waxing.', benefits: ['Discreet & hygienic', 'Skilled technique'], duration: '20–30 min', price: '₹ ---' },
      { name: 'Chocolate Waxing', icon: '🍫', desc: 'Nourishing chocolate wax for sensitive skin.', benefits: ['Gentle on skin', 'Moisturising'], duration: 'varies', price: '₹ ---' },
      { name: 'Rica Waxing', icon: '🌿', desc: 'Premium rica wax, low irritation.', benefits: ['Ideal for sensitive skin', 'Smooth finish'], duration: 'varies', price: '₹ ---' },
    ],
  },
  {
    key: 'nails', label: 'Mani & Pedi', icon: '💅',
    desc: 'Hand and foot care from a basic tidy-up to full spa indulgence and nail art.',
    items: [
      { name: 'Basic Manicure', icon: '💅', desc: 'Everyday hand care & polish.', benefits: ['Neat, tidy nails', 'Soft hands'], duration: '30 min', price: '₹ ---' },
      { name: 'Basic Pedicure', icon: '🦶', desc: 'Everyday foot care & polish.', benefits: ['Soft feet', 'Neat nails'], duration: '35–40 min', price: '₹ ---' },
      { name: 'Spa Manicure', icon: '💆‍♀️', desc: 'Relaxing hand spa with massage.', benefits: ['Deep hydration', 'Relaxing massage'], duration: '45 min', price: '₹ ---' },
      { name: 'Spa Pedicure', icon: '💆', desc: 'Relaxing foot spa with massage.', benefits: ['Deep hydration', 'Relaxing massage'], duration: '50–60 min', price: '₹ ---' },
      { name: 'Nail Extension', icon: '💎', desc: 'Custom-length nail extensions.', benefits: ['Elegant length', 'Durable finish'], duration: '60–90 min', price: '₹ ---' },
      { name: 'Nail Art', icon: '🎨', desc: 'Creative custom nail designs.', benefits: ['Unique designs', 'Event-ready'], duration: '30–60 min', price: '₹ ---' },
      { name: 'Gel Polish', icon: '✨', desc: 'Chip-resistant glossy gel polish.', benefits: ['Long-lasting shine', 'Quick dry'], duration: '30–40 min', price: '₹ ---' },
    ],
  },
  {
    key: 'body', label: 'Body Care', icon: '🧖',
    desc: 'Relaxing, restorative treatments for the whole body.',
    items: [
      { name: 'Body Polishing', icon: '🌟', desc: 'Full-body exfoliation for smooth skin.', benefits: ['Removes dead skin', 'Even tone'], duration: '60 min', price: '₹ ---' },
      { name: 'Body Massage', icon: '💆', desc: 'Relaxing full-body massage.', benefits: ['Stress relief', 'Muscle relaxation'], duration: '45–60 min', price: '₹ ---' },
      { name: 'Body Scrub', icon: '🧴', desc: 'Exfoliating scrub for soft skin.', benefits: ['Smooth texture', 'Refreshed skin'], duration: '30–40 min', price: '₹ ---' },
      { name: 'Body Wrap', icon: '🌿', desc: 'Detoxifying & firming body wrap.', benefits: ['Skin firming', 'Detox effect'], duration: '45–60 min', price: '₹ ---' },
      { name: 'Aromatherapy Massage', icon: '🕯️', desc: 'Essential-oil massage for relaxation.', benefits: ['Deep relaxation', 'Mood boost'], duration: '60 min', price: '₹ ---' },
    ],
  },
];
