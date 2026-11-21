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

  // Replace with real partner / client names. Optional `logo` is a path under /public (e.g. "/img/acme.svg").
  partners: [
    { name: 'CRDB BANK' },
    { name: 'NMB BANK' },
    { name: 'DODOMA JIJI COUNCIL' },
    { name: 'OSBORN' },
    { name: 'CANON ANDREA MWAKA' },
    { name: 'CAPITAL CITY MALL' }
  ],

  services: ['cctv', 'fence', 'network', 'gate', 'wholesale']
};
