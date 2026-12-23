'use strict';

/**
 * Edit this file to make the site yours. Nothing here is secret.
 * (Admin credentials live in data/admin.json, created by `npm run create-admin`.)
 */
module.exports = {
  company: 'WisJane Smart Systems',
  tagline: 'CCTV · Electric fencing · Networking · Wholesale · Gate motors',

  // Digits only, country code first, no "+" (Tanzania = 255).
  whatsapp: '255759000939',
  phone: '+255 759 000 939',
  email: 'info@wss.co.tz',
  address: 'Capital City Mall, Dodoma, Tanzania',
  hours: { en: 'Mon–Sat, 8:00–17:30', sw: 'Jumatatu–Jumamosi, 2:00 asubuhi–11:30 jioni' },

  // Optional `logo` is a path under /public (e.g. "/img/acme.svg").
  partners: [
    { name: 'CRDB', logo: '/img/crdb.svg' },
    { name: 'TANROADS', logo: '/img/tanroads.png' },
    { name: 'NBC', logo: '/img/nbc.svg' },
    { name: 'Dodoma City Council', logo: '/img/dcc.png' },
    { name: 'NAOT', logo: '/img/naot.png' },
    { name: 'HESLB', logo: '/img/heslb.png' },
    { name: 'UDSM', logo: '/img/udsm.png' },
    { name: 'Tume ya Taifa ya Uchaguzi (NEC)', logo: '/img/nec.png' },
    { name: 'Ofisi ya Taifa ya Takwimu', logo: '/img/takwimu.png' },
    { name: 'FINCA', logo: '/img/finca.png' },
    { name: 'Imarisha Maisha', logo: '/img/imarisha.png' },
    { name: 'Kalpa Taru', logo: '/img/kt.png' },
    { name: 'Larsen & Toubro', logo: '/img/lt.png' },
    { name: 'Nakiete Pharmacy', logo: '/img/nakiete.png' },
    { name: 'VETA', logo: '/img/veta.png' }
  ],

  services: ['cctv', 'fence', 'network', 'gate', 'fleet', 'wholesale']
};
