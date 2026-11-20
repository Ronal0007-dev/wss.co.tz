'use strict';

/**
 * Flat translation tables. Keys ending in ".html" may contain markup and are
 * rendered unescaped, so only put trusted text in them.
 */
const en = {
  'meta.title': 'WisJane Smart Systems — CCTV, electric fencing, networking and gate motors',
  'meta.description':
    'CCTV cameras, electric fences, networking and automatic sliding gate motors, supplied, installed and maintained by one team. Wholesale stock for installers.',

  'nav.home': 'Home',
  'nav.services': 'What we do',
  'nav.about': 'About us',
  'nav.partners': 'Partners',
  'nav.contact': 'Contact us',
  'nav.menu': 'Menu',
  'nav.langGroup': 'Language',

  'hero.eyebrow': 'Security & connectivity',
  'hero.title.html': 'We secure what you’ve built, <span class="u">and keep it connected.</span>',
  'hero.lead':
    'CCTV cameras, electric fences, structured networking and automatic sliding gate motors, supplied, installed and looked after by one team.',
  'hero.cta1': 'Request a site visit',
  'hero.cta2': 'See what we do',
  'hero.t1': 'Free site survey',
  'hero.t2': 'Clean installation and handover',
  'hero.t3': 'After-sales support',
  'hero.t4': 'Wholesale for installers',

  'panel.title': 'Site overview',
  'panel.live': 'Live',
  'panel.cam1': 'Main gate',
  'panel.cam2': 'Parking',
  'panel.cam3': 'Perimeter',
  'panel.cam4': 'Reception',
  'panel.fence': 'Electric fence',
  'panel.fence.s': 'Armed',
  'panel.gate': 'Sliding gate',
  'panel.gate.s': 'Closed',
  'panel.net': 'Network',
  'panel.net.s': 'Online',

  'svc.eyebrow': 'What we do',
  'svc.title.html': 'Five services, <em>one accountable team.</em>',
  'svc.intro':
    'Every job starts with a site survey and ends with a handover you can understand. You deal with one company from the first visit to the last service call.',
  'svc.cta': 'Request a quote',
  'svc.trade': 'Trade',
  'svc.cctv.title': 'CCTV & surveillance',
  'svc.cctv.text':
    'Cameras placed by what they need to see, not by what fits the box. Clear pictures day and night, viewing on your phone, and recordings you can actually retrieve.',
  'svc.cctv.f1': 'HD and night vision',
  'svc.cctv.f2': 'Remote viewing',
  'svc.cctv.f3': 'Recorders and storage',
  'svc.fence.title': 'Electric fencing',
  'svc.fence.text':
    'Energisers, wire and earthing designed around your perimeter, with an alarm and warning signs that follow safe practice.',
  'svc.fence.f1': 'Energisers and wiring',
  'svc.fence.f2': 'Alarm and signage',
  'svc.fence.f3': 'Earthing and testing',
  'svc.network.title': 'Networking',
  'svc.network.text':
    'Cabling, switches, routers and Wi-Fi laid out so the office, the cameras and your visitors’ phones don’t fight over one connection.',
  'svc.network.f1': 'Structured cabling',
  'svc.network.f2': 'Wi-Fi and routers',
  'svc.network.f3': 'Switches and racks',
  'svc.gate.title': 'Automatic sliding gates',
  'svc.gate.text':
    'Slide-gate motors fitted, aligned and tested, with remote, keypad or phone control and a manual release for when the power is out.',
  'svc.gate.f1': 'Slide-gate motors',
  'svc.gate.f2': 'Remote, keypad and app',
  'svc.gate.f3': 'Manual release',
  'svc.wholesale.title': 'Wholesale supply',
  'svc.wholesale.text':
    'Cameras, recorders, cable, energisers and motors by the carton for installers and resellers, with honest lead times.',
  'svc.wholesale.f1': 'Cameras and recorders',
  'svc.wholesale.f2': 'Cable and accessories',
  'svc.wholesale.f3': 'Energisers and motors',
  'svc.wholesale.cta': 'Ask for the trade list',

  'about.eyebrow': 'About us',
  'about.title.html': 'A small team that <em>stays after</em> the install.',
  'about.p1':
    'A security system is only as good as the person who answers when it stops working. So we survey first, quote plainly, install cleanly, and pick up the phone afterwards.',
  'about.p2':
    'We work with homes, schools, offices, warehouses and public institutions across Tanzania, and we supply other installers who prefer to buy their equipment from people who understand it.',
  'about.serve': 'Who we work with',
  'about.serve1': 'Homes',
  'about.serve2': 'Schools',
  'about.serve3': 'Offices',
  'about.serve4': 'Warehouses',
  'about.serve5': 'Public institutions',
  'about.steps': 'How a project runs',
  'about.s1.title': 'Survey',
  'about.s1.text': 'We visit, measure and note what needs protecting.',
  'about.s2.title': 'Quote',
  'about.s2.text': 'A clear, itemised price and timeline. No “miscellaneous”.',
  'about.s3.title': 'Install',
  'about.s3.text': 'Neat cabling, tested equipment, minimal disruption.',
  'about.s4.title': 'Support',
  'about.s4.text': 'A walkthrough at handover and a number that gets answered.',

  'partners.eyebrow': 'Partners',
  'partners.title.html': 'Brands we stock and <em>people we work with.</em>',
  'partners.text':
    'Equipment from manufacturers we trust, and organisations that have trusted us with their sites.',

  'contact.eyebrow': 'Contact us',
  'contact.title.html': 'Tell us about <em>your site.</em>',
  'contact.text':
    'A few lines is enough. We reply within one working day, usually sooner, and book a visit if it helps.',
  'contact.phone': 'Phone',
  'contact.email': 'Email',
  'contact.visit': 'Visit',
  'contact.hours': 'Hours',
  'contact.whatsapp': 'Chat on WhatsApp',

  'form.title': 'Send us a message',
  'form.note': 'We reply within one working day.',
  'form.name': 'Your name',
  'form.email': 'Email',
  'form.phone': 'Phone (optional)',
  'form.service': 'What do you need?',
  'form.service.placeholder': 'Choose one',
  'form.service.other': 'Something else',
  'form.message': 'Tell us about the site',
  'form.send': 'Send message',
  'form.sending': 'Sending…',
  'form.success': 'Thank you. Your message has arrived and we’ll be in touch shortly.',
  'form.error': 'Something went wrong. Please try again, or message us on WhatsApp.',
  'form.err.required': 'This field is required.',
  'form.err.email': 'Please enter a valid email address.',
  'form.err.long': 'This is too long.',
  'form.err.rate': 'Too many messages in a short time. Please try again later.',

  'footer.tag': 'CCTV, electric fencing, networking, gate motors and wholesale supply.',
  'footer.links': 'Explore',
  'footer.contact': 'Contact',
  'footer.rights': 'All rights reserved.',
  'footer.top': 'Back to top',
  'whatsapp.label': 'Chat with us on WhatsApp',
  'whatsapp.prefill': 'Hello, I would like to ask about your services.'
};

const sw = {
  'meta.title': 'WisJane Smart Systems — CCTV, uzio wa umeme, mitandao na mota za milango',
  'meta.description':
    'Kamera za CCTV, uzio wa umeme, mitandao na mota za milango ya kuteleza, tunauza, tunafunga na kutunza kwa timu moja. Bidhaa za jumla kwa mafundi.',

  'nav.home': 'Mwanzo',
  'nav.services': 'Tunachofanya',
  'nav.about': 'Kuhusu sisi',
  'nav.partners': 'Washirika',
  'nav.contact': 'Wasiliana nasi',
  'nav.menu': 'Menyu',
  'nav.langGroup': 'Lugha',

  'hero.eyebrow': 'Usalama na mawasiliano',
  'hero.title.html': 'Tunalinda ulichojenga, <span class="u">na kukiweka kimeunganishwa.</span>',
  'hero.lead':
    'Kamera za CCTV, uzio wa umeme, mitandao ya kompyuta na mota za milango ya kuteleza, tunauza, tunafunga na kutunza kwa timu moja.',
  'hero.cta1': 'Omba ukaguzi wa eneo',
  'hero.cta2': 'Tazama huduma zetu',
  'hero.t1': 'Ukaguzi wa eneo bila malipo',
  'hero.t2': 'Ufungaji safi na makabidhiano',
  'hero.t3': 'Huduma baada ya mauzo',
  'hero.t4': 'Bidhaa za jumla kwa mafundi',

  'panel.title': 'Muhtasari wa eneo',
  'panel.live': 'Moja kwa moja',
  'panel.cam1': 'Lango kuu',
  'panel.cam2': 'Maegesho',
  'panel.cam3': 'Mzunguko',
  'panel.cam4': 'Mapokezi',
  'panel.fence': 'Uzio wa umeme',
  'panel.fence.s': 'Umewashwa',
  'panel.gate': 'Lango la kuteleza',
  'panel.gate.s': 'Limefungwa',
  'panel.net': 'Mtandao',
  'panel.net.s': 'Unafanya kazi',

  'svc.eyebrow': 'Tunachofanya',
  'svc.title.html': 'Huduma tano, <em>timu moja inayowajibika.</em>',
  'svc.intro':
    'Kila kazi huanza kwa kukagua eneo na kuisha kwa makabidhiano unayoyaelewa. Unashughulika na kampuni moja tangu ziara ya kwanza hadi huduma ya mwisho.',
  'svc.cta': 'Omba bei',
  'svc.trade': 'Jumla',
  'svc.cctv.title': 'CCTV na ufuatiliaji',
  'svc.cctv.text':
    'Kamera zinawekwa kulingana na kinachohitaji kuonekana, si kulingana na nafasi iliyopo. Picha safi mchana na usiku, kuangalia kwa simu, na rekodi unazoweza kuzipata.',
  'svc.cctv.f1': 'HD na uoni wa usiku',
  'svc.cctv.f2': 'Kuangalia kwa mbali',
  'svc.cctv.f3': 'Rekoda na hifadhi',
  'svc.fence.title': 'Uzio wa umeme',
  'svc.fence.text':
    'Kifaa cha kuchaji, waya na earthing kulingana na mzunguko wa eneo lako, pamoja na king’ora na alama za tahadhari kwa mujibu wa usalama.',
  'svc.fence.f1': 'Kifaa cha kuchaji na nyaya',
  'svc.fence.f2': 'King’ora na alama',
  'svc.fence.f3': 'Earthing na majaribio',
  'svc.network.title': 'Mitandao',
  'svc.network.text':
    'Ufungaji wa nyaya, switch, ruta na Wi-Fi ili ofisi, kamera na simu za wageni wako zisigombanie muunganisho mmoja.',
  'svc.network.f1': 'Nyaya zilizopangwa',
  'svc.network.f2': 'Wi-Fi na ruta',
  'svc.network.f3': 'Switch na raki',
  'svc.gate.title': 'Milango ya kuteleza ya kiotomatiki',
  'svc.gate.text':
    'Mota za milango ya kuteleza zinafungwa, zinapangwa na kujaribiwa; udhibiti kwa remote, kibodi au simu, na njia ya mkono wakati umeme umekatika.',
  'svc.gate.f1': 'Mota za milango',
  'svc.gate.f2': 'Remote, kibodi na app',
  'svc.gate.f3': 'Ufunguzi wa mkono',
  'svc.wholesale.title': 'Bidhaa za jumla',
  'svc.wholesale.text':
    'Kamera, rekoda, nyaya, vifaa vya uzio na mota kwa wingi kwa mafundi na wauzaji, kwa muda sahihi wa kuletewa.',
  'svc.wholesale.f1': 'Kamera na rekoda',
  'svc.wholesale.f2': 'Nyaya na vifaa',
  'svc.wholesale.f3': 'Vichaji na mota',
  'svc.wholesale.cta': 'Omba orodha ya bei za jumla',

  'about.eyebrow': 'Kuhusu sisi',
  'about.title.html': 'Timu ndogo <em>inayobaki baada</em> ya ufungaji.',
  'about.p1':
    'Mfumo wa usalama ni mzuri tu kama mtu anayepokea simu pale unapoharibika. Kwa hiyo tunakagua kwanza, tunatoa bei wazi, tunafunga kwa usafi, na tunapokea simu baadaye.',
  'about.p2':
    'Tunafanya kazi na nyumba, shule, ofisi, maghala na taasisi za umma nchini Tanzania, na tunawauzia mafundi wengine wanaopendelea kununua vifaa kwa watu wanaovielewa.',
  'about.serve': 'Tunaofanya nao kazi',
  'about.serve1': 'Nyumba',
  'about.serve2': 'Shule',
  'about.serve3': 'Ofisi',
  'about.serve4': 'Maghala',
  'about.serve5': 'Taasisi za umma',
  'about.steps': 'Jinsi mradi unavyoendeshwa',
  'about.s1.title': 'Ukaguzi',
  'about.s1.text': 'Tunatembelea, tunapima na kuandika kinachohitaji ulinzi.',
  'about.s2.title': 'Bei',
  'about.s2.text': 'Bei na muda vilivyo wazi, kipengele kwa kipengele. Hakuna “mengineyo”.',
  'about.s3.title': 'Ufungaji',
  'about.s3.text': 'Nyaya nadhifu, vifaa vilivyojaribiwa, usumbufu mdogo.',
  'about.s4.title': 'Msaada',
  'about.s4.text': 'Maelezo wakati wa makabidhiano na namba inayopokelewa.',

  'partners.eyebrow': 'Washirika',
  'partners.title.html': 'Chapa tunazouza na <em>watu tunaofanya nao kazi.</em>',
  'partners.text':
    'Vifaa kutoka kwa watengenezaji tunaowaamini, na taasisi zilizotuamini na maeneo yao.',

  'contact.eyebrow': 'Wasiliana nasi',
  'contact.title.html': 'Tuambie kuhusu <em>eneo lako.</em>',
  'contact.text':
    'Mistari michache inatosha. Tunajibu ndani ya siku moja ya kazi, mara nyingi mapema zaidi, na kupanga ziara ikiwa inasaidia.',
  'contact.phone': 'Simu',
  'contact.email': 'Barua pepe',
  'contact.visit': 'Tutembelee',
  'contact.hours': 'Saa za kazi',
  'contact.whatsapp': 'Ongea nasi WhatsApp',

  'form.title': 'Tutumie ujumbe',
  'form.note': 'Tunajibu ndani ya siku moja ya kazi.',
  'form.name': 'Jina lako',
  'form.email': 'Barua pepe',
  'form.phone': 'Simu (si lazima)',
  'form.service': 'Unahitaji nini?',
  'form.service.placeholder': 'Chagua moja',
  'form.service.other': 'Kitu kingine',
  'form.message': 'Tuambie kuhusu eneo lako',
  'form.send': 'Tuma ujumbe',
  'form.sending': 'Inatuma…',
  'form.success': 'Asante. Ujumbe wako umefika na tutawasiliana nawe hivi karibuni.',
  'form.error': 'Kuna tatizo lililotokea. Tafadhali jaribu tena, au tutumie ujumbe WhatsApp.',
  'form.err.required': 'Sehemu hii inahitajika.',
  'form.err.email': 'Tafadhali weka barua pepe sahihi.',
  'form.err.long': 'Ni ndefu kupita kiasi.',
  'form.err.rate': 'Jumbe nyingi kwa muda mfupi. Tafadhali jaribu tena baadaye.',

  'footer.tag': 'CCTV, uzio wa umeme, mitandao, mota za milango na bidhaa za jumla.',
  'footer.links': 'Gundua',
  'footer.contact': 'Mawasiliano',
  'footer.rights': 'Haki zote zimehifadhiwa.',
  'footer.top': 'Rudi juu',
  'whatsapp.label': 'Ongea nasi kupitia WhatsApp',
  'whatsapp.prefill': 'Habari, ningependa kuuliza kuhusu huduma zenu.'
};

module.exports = { en, sw, languages: ['en', 'sw'] };
