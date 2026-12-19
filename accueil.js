/* Vignette YouTube introuvable : on retire l’image (remplace les attributs onerror, bloqués par la politique de sécurité) */
document.addEventListener("error", ev => { const i = ev.target; if (i instanceof HTMLImageElement && i.hasAttribute("data-vignette")) i.remove(); }, true);
/* ===== Coordonnées à remplacer ===== */
/* Envoi automatique de chaque demande du formulaire (WhatsApp ou e-mail) vers votre boîte (service gratuit FormSubmit).
   La toute première demande déclenche un e-mail d’activation de FormSubmit : cliquez sur « Activate Form ». */
const FORM_ENDPOINT = "https://formsubmit.co/ajax/485a6425ed02c58000aa410e53586e3c"; /* alias privé FormSubmit */
const CONFIG = { email: "contact@formosaespresso.com", phone: "+886 973 872 881", whatsapp: "886973872881" };

/* ===== Langues : fr (par défaut), en, ar ===== */
const LANGS = ["fr", "en", "ar"];
const I18N = {
fr: {
  metaTitle: "Machines espresso professionnelles en Tunisie | Formosa Espresso",
  metaDesc: "Machines à café espresso professionnelles et moulins importés de Chine, sélectionnés pour leur qualité : 1 et 2 groupes, prix en dinars, livraison, installation, formation barista et entretien.",
  langAria: "Langue",
  util1: "Livraison, installation et formation dans toute la Tunisie",
  util2: "Devis ferme sous un jour ouvré · Importateur direct",
  menu: "menu",
  "nav.machines": "machines espresso", "nav.grinders": "moulins", "nav.compare": "comparer", "nav.services": "services", "nav.brand": "nos machines", "nav.contact": "contact",
  "cta.quote": "Demander un devis",
  "hero.aria": "Nos machines", "hero.dots": "Choisir une image", "hero.prev": "Image précédente", "hero.next": "Image suivante", "hero.prevGlyph": "←", "hero.nextGlyph": "→",
  "hero.of": "{i} sur {n}", "hero.img": "Image {i}", "hero.cta": "Découvrir la {n}",
  "intro.label": "Formosa Espresso · Tunisie",
  "intro.h2": "le comptoir professionnel, sans compromis.",
  "intro.big": "Nous importons des machines espresso et moulins chinois de haute qualité, puis nous les installons et les entretenons pour les cafés, restaurants et hôtels tunisiens. Double chaudière, pompe rotative, groupe 58 mm : l’équipement d’un vrai bar, à un prix accessible.",
  fact1: "porte-filtre professionnel", fact2: "monophasé, sans triphasé", fact3b: "2 ans", fact3: "garantie constructeur",
  "cat.aria": "Catégories",
  "cat1.alt": "Machine espresso FE-210 Classic sur un comptoir de café", "cat1.label": "6 modèles · 1 et 2 groupes", "cat1.h3": "machines espresso commerciales",
  "cat2.alt": "Barista utilisant le moulin FG-83", "cat2.label": "Meules plates 83 mm", "cat2.h3": "moulins à café",
  discover: "Découvrir",
  "range.label": "La gamme", "range.h2": "choisir son équipement", "range.filterAria": "Filtrer la gamme",
  "range.note": "Prix indicatifs en dinars tunisiens, TVA incluse, hors livraison et installation. La fourchette dépend du coloris, du taux de change et des frais de douane au moment de la commande ; nous confirmons un prix ferme sous un jour ouvré.",
  "f.g1": "1 groupe", "f.g2": "2 groupes", "tl.h": "Votre spécialiste de l’équipement café professionnel en Tunisie", "tl.g1": "Machines 1 groupe", "tl.g2": "Machines 2 groupes", "tl.grinder": "Moulins", "tl.set": "Sets machine + moulin", "tl.water": "Filtration d’eau", "tl.tools": "Outils barista", "tl.install": "Installation", "tl.train": "Formation barista", "tl.care": "Entretien et pièces", "tl.acad": "Académie", "tl.models": "{n} modèle(s)", "tl.quote": "Sur devis", "tl.free": "Gratuit", "tl.waterMsg": "Je souhaite une solution de filtration / adoucissement de l’eau pour ma machine.", "tl.toolsMsg": "Je cherche des outils barista (tasseur, pichet à lait, balance, brosses…).", "tl.careMsg": "Je souhaite un entretien ou des pièces détachées pour ma machine.", "tl.installMsg": "Je souhaite une visite technique pour l’installation d’une machine.", "f.all": "tout", "f.machine": "machines espresso", "f.grinder": "moulins",
  "type.machine": "Machine espresso", "type.grinder": "Moulin à café",
  from: "à partir de", view: "Voir {n}",
  "cmp.label": "Comparer", "cmp.h2": "trouver votre machine",
  "cmp.lede": "Repère : un groupe jusqu’à environ 150 tasses par jour, deux groupes au-delà. La taille de la chaudière vapeur compte si vous servez beaucoup de boissons lactées.",
  "cmp.type": "Type", "cmp.price": "Prix TTC",
  "nav.learn": "académie", "nav.videos": "vidéos", "nav.aria": "Rubriques", "ac.label": "Académie Formosa", "ac.bandH": "apprendre l’espresso, leçon par leçon", "ac.bandP": "Des bases du café à l’entretien de la machine : de courtes leçons, en vidéo ou écrites, dans l’ordre où un barista les apprend, avec un exercice à chaque étape.", "ac.start": "Commencer les leçons", "ac.resume": "Reprendre : leçon {i}", "ac.h2": "Apprendre l’espresso, leçon par leçon", "ac.lede": "{n} leçons en {l} niveaux, des bases du café à l’entretien de la machine : {v} en vidéo, les autres écrites, chacune avec l’essentiel et un exercice. Gratuit, à votre rythme : votre progression est gardée sur cet appareil.", "ac.lang": "Les vidéos sont en arabe, choisies auprès de baristas reconnus. Résumés, points clés et exercices rédigés par Formosa Espresso.", "ac.progress": "{d} / {n} leçons terminées", "ac.chap": "Chapitre {i}", "ac.count": "{n} leçon(s)", "ac.lesson": "Leçon {i}", "ac.seen": "Terminée", "ac.level": "Niveau {i}", "ac.readFull": "Lire la leçon", "ac.essentiel": "L’essentiel", "ac.exercise": "Exercice au comptoir", "ac.written": "Leçon écrite", "ac.more": "Pour aller plus loin", "ac.moreNote": "Articles de Qavashop Academy, en anglais.", "ac.next": "Leçon suivante", "ac.by": "Vidéo : {c}", "ac.play": "Lire la leçon {i} : {t}", "ac.reset": "Remettre à zéro", "ac.kitH": "Ce qu’il vous faut", "ac.kitP": "Pour suivre les leçons dans de bonnes conditions :", "ac.kit": "Une machine espresso avec porte-filtre 58 mm|Un moulin à meules plates, réglable finement|Un tasseur 58 mm et une balance avec minuteur|Un pichet à lait inox|Un adoucisseur d’eau (l’eau en Tunisie est calcaire)", "ac.seeMachines": "Voir les machines", "ac.trainH": "Apprendre sur votre propre machine", "ac.trainP": "À l’installation, nous formons votre équipe sur place : réglage du moulin sur votre café, extraction, lait et nettoyage quotidien.", "ac.trainBtn": "Demander une formation", "ac.trainMsg": "Je souhaite une formation barista sur place.", "vid.label": "Vidéos", "vid.h2": "voir les machines en action", "vid.lede": "Présentation, utilisation et entretien de nos machines.", "vid.credit": "Vidéos de Koryaiko Philippine, diffusées depuis YouTube.", "vid.play": "Lire la vidéo : {t}", "vid.yt": "Voir sur YouTube", "vid.model": "Voir la {n}", "sh.video": "Voir la vidéo", "cmp.open": "Comparer toutes les caractéristiques", "done.title": "Demande envoyée", "done.titleFail": "Dernière étape", "done.wait": "Envoi de votre demande…", "done.ok": "Merci {n} ! Votre demande est bien arrivée chez nous. Nous vous répondons sous un jour ouvré au {p}.", "done.fail": "Merci {n}. L’envoi automatique n’a pas abouti : envoyez le message qui s’est ouvert, ou écrivez-nous sur WhatsApp au {w}.", "done.wa": "Une conversation WhatsApp pré-remplie s’est aussi ouverte : appuyez sur Envoyer pour échanger directement avec nous.", "done.mail": "Un e-mail pré-rempli s’est aussi ouvert dans votre messagerie : envoyez-le si vous voulez en garder une copie.", "done.recap": "Votre demande", "done.again": "Envoyer une autre demande",
  "brand.alt": "Machine FE-120 Duo et moulin dans un café", "brand.label": "Nos machines", "brand.h2": "la qualité chinoise, choisie pour la Tunisie.",
  "brand.lede": "Nous importons des machines espresso chinoises de haute qualité, sélectionnées directement auprès d’usines spécialisées. Chaque modèle de la gamme est choisi pour sa fiabilité au comptoir et son rapport qualité-prix.",
  "brand.dt1": "Chaudières", "brand.dd1": "Systèmes double et multi-chaudières, dont le groupe E61 saturé.",
  "brand.dt2": "Température", "brand.dd2": "Régulation PID sur toute la gamme, double PID sur les deux groupes.",
  "brand.dt3": "Sélection", "brand.dd3": "Usines choisies sur place, modèles testés avant d’entrer dans la gamme.",
  "brand.dt4": "Service", "brand.dd4": "Installation, formation, pièces et entretien assurés en Tunisie.",
  "svc.label": "Services", "svc.h2": "de la livraison au premier espresso", "svc.lede": "Un seul interlocuteur en Tunisie, avant et après l’achat.",
  "svc.1l": "01 · Conseil", "svc.1h": "visite technique", "svc.1p": "Tasses par jour, place au comptoir, arrivée d’eau et ligne électrique : nous dimensionnons l’équipement avec vous.",
  "svc.2l": "02 · Installation", "svc.2h": "mise en service", "svc.2p": "Raccordement eau et vidange, adoucisseur, réglage des groupes et calibrage du moulin sur votre café.",
  "svc.3l": "03 · Formation", "svc.3h": "formation barista", "svc.3p": "Dosage, extraction, texture du lait et nettoyage quotidien, sur place avec votre équipe.",
  "svc.4l": "04 · Après-vente", "svc.4h": "entretien et pièces", "svc.4p": "Maintenance préventive, détartrage et pièces d’usure en stock : joints, douchettes, meules.",
  "faq.label": "Questions fréquentes", "faq.h2": "avant de commander",
  "faq.q1": "Livrez-vous partout en Tunisie ?", "faq.a1": "Oui : Grand Tunis, Cap Bon, Sahel, Sfax, Djerba et le reste du pays. Les frais et délais sont précisés sur le devis.",
  "faq.q2": "Faut-il une installation électrique spéciale ?", "faq.a2": "Toutes nos machines fonctionnent en 220 V monophasé. Les deux groupes consomment 4200 W et doivent être sur une ligne dédiée ; les un groupe vont de 2900 à 3200 W. Un raccordement à l’eau et une évacuation sont nécessaires, sauf pour la FE-110 Mini qui fonctionne aussi sur réservoir. Nous recommandons un adoucisseur et un régulateur de tension.",
  "faq.q3": "Que couvre la garantie ?", "faq.a3": "La garantie constructeur de 2 ans couvre les défauts de fabrication. Les pièces d’usure et les pannes dues au calcaire sont exclues.",
  "faq.q4": "Pourquoi un prix en fourchette ?", "faq.a4": "Le prix ferme dépend du coloris, du taux de change et des frais de douane au moment de l’importation. Nous l’envoyons sous un jour ouvré après votre demande.",
  "faq.q5": "Quels moyens de paiement acceptez-vous ?", "faq.a5": "En ligne : commandez depuis la fiche d’un produit et payez en espèces au livreur, à la livraison. Pour une commande de plus de 4 000 DT, un acompte de 10 % par virement bancaire est demandé avant l’expédition. Livraison : accessoires 7 DT, moulin 20 DT, machine 50 DT. Sur devis : virement bancaire, chèque ou espèces, avec une facture et TVA pour chaque commande. Pour les packs ouverture : 5 % de remise en payant tout à la commande, ou un acompte de 40 % puis 12 ou 24 mensualités, par traites ou virement, sous réserve d’acceptation du dossier.",
    "ct.label": "Contact", "ct.h2": "parlons de votre comptoir",
  "ct.lede": "Indiquez le modèle qui vous intéresse et votre ville : nous répondons sous un jour ouvré avec un prix ferme.",
  "ct.email": "E-mail", "ct.phone": "Téléphone · WhatsApp", "ct.showroom": "Adresse · showroom", "ct.showroomV": "Boutique N°03, Résidence Nablus, Manouba, Tunisie · démonstration sur rendez-vous", "ct.hours": "Horaires", "ct.hoursV": "Lundi au samedi, 9 h – 18 h", "ct.hoursSun": "Dimanche : fermé", "ct.mapShow": "Afficher la carte", "ct.mapNote": "Charge Google Maps", "ct.dir": "Itinéraire", "ct.mapTitle": "Plan d'accès Formosa Espresso, Manouba", "ct.copy": "Copier",
  "f.model": "Modèle", "f.name": "Nom", "f.phone": "Téléphone", "f.type": "Établissement", "f.city": "Ville", "f.email": "E-mail (facultatif)", "f.project": "Votre projet",
  "t.cafe": "Café / salon de thé", "t.resto": "Restaurant", "t.hotel": "Hôtel", "t.kiosk": "Coffee-shop / kiosque", "t.office": "Bureau", "t.reseller": "Revendeur",
  "f.msgPh": "Ex. : ouverture d’un café à Sousse, environ 200 tasses par jour.",
  "f.small": "Votre demande nous parvient directement. Avec WhatsApp, une conversation pré-remplie s’ouvre aussi.", "f.send": "Envoyer la demande", "wa.floatShort": "WhatsApp", "done.form": "Pour une réponse encore plus rapide, écrivez-nous sur WhatsApp au {w}.", "done.failForm": "Désolé {n}, votre demande n’a pas pu être envoyée. Vérifiez votre connexion et réessayez, ou écrivez-nous sur WhatsApp au {w}.", "done.titleFailForm": "Envoi non abouti", "done.retry": "Réessayer", "wa.float": "Écrire sur WhatsApp", "wa.floatMsg": "Bonjour Formosa Espresso, j’ai une question sur vos machines.",
  "f.wa": "Envoyer par WhatsApp", "f.mail": "Par e-mail", "f.advise": "Je ne sais pas encore, conseillez-moi", "f.toAdvise": "à conseiller",
  "msg.hello": "Bonjour Formosa Espresso,", "msg.quote": "Je souhaite un devis.", "msg.subject": "Demande de devis — {m}",
  "msg.waQuote": "Bonjour Formosa Espresso, je souhaite un devis pour la {n} ({p} TTC).",
  "toast.wa": "Votre demande s’ouvre dans WhatsApp.", "toast.mail": "Votre demande s’ouvre dans votre messagerie.", "toast.sent": "Merci ! Votre demande nous a bien été envoyée. Nous vous répondons sous un jour ouvré.", "toast.copied": "Copié : {t}", "toast.select": "Texte sélectionné, copiez-le.",
  "sh.close": "Fermer", "sh.price": "Prix indicatif TTC", "sh.quote": "Demander un devis", "sh.wa": "WhatsApp",
  "sh.photo": "Photo {i}", "sh.photoProd": "Photo produit", "sh.photoScene": "Photo en situation", "sh.inUse": "{n} en situation",
  "ft.tag": "Machines espresso et moulins professionnels importés de Chine pour les cafés, restaurants et hôtels en Tunisie.",
  "ft.range": "Gamme", "ft.services": "Services", "ft.contact": "Contact",
  "ft.l1": "Installation", "ft.l2": "Formation barista", "ft.l3": "Entretien et pièces", "ft.l5": "Questions fréquentes",
  "ft.city": "Boutique N°03, Résidence Nablus, Manouba, Tunisie", "ft.hours": "Lun – sam, 9 h – 18 h · dim. fermé",
  "ft.legal1": "© 2026 Formosa Espresso. Tous droits réservés.",
  "ft.legal2": "Photos non contractuelles.",
  cur: "DT"
},
en: {
  metaTitle: "Professional espresso machines in Tunisia | Formosa Espresso",
  metaDesc: "Professional espresso machines and grinders imported from China and selected for quality: 1 and 2 groups, prices in dinars, delivery, installation, barista training and servicing.",
  langAria: "Language",
  util1: "Delivery, installation and training across Tunisia",
  util2: "Firm quote within one business day · Direct importer",
  menu: "menu",
  "nav.machines": "espresso machines", "nav.grinders": "grinders", "nav.compare": "compare", "nav.services": "services", "nav.brand": "our machines", "nav.contact": "contact",
  "cta.quote": "Request a quote",
  "hero.aria": "Our machines", "hero.dots": "Choose an image", "hero.prev": "Previous image", "hero.next": "Next image", "hero.prevGlyph": "←", "hero.nextGlyph": "→",
  "hero.of": "{i} of {n}", "hero.img": "Image {i}", "hero.cta": "Discover the {n}",
  "intro.label": "Formosa Espresso · Tunisia",
  "intro.h2": "the professional counter, no compromise.",
  "intro.big": "We import high-quality Chinese espresso machines and grinders, then install and service them for cafés, restaurants and hotels in Tunisia. Dual boiler, rotary pump, 58 mm group: the equipment of a real bar, at an accessible price.",
  fact1: "professional portafilter", fact2: "single-phase, no three-phase needed", fact3b: "2 years", fact3: "manufacturer warranty",
  "cat.aria": "Categories",
  "cat1.alt": "FE-210 Classic espresso machine on a café counter", "cat1.label": "6 models · 1 and 2 groups", "cat1.h3": "commercial espresso machines",
  "cat2.alt": "Barista using the FG-83 grinder", "cat2.label": "83 mm flat burrs", "cat2.h3": "coffee grinders",
  discover: "Discover",
  "range.label": "The range", "range.h2": "choose your equipment", "range.filterAria": "Filter the range",
  "range.note": "Indicative prices in Tunisian dinars, VAT included, excluding delivery and installation. The range depends on colour, exchange rate and customs duties at the time of order; we confirm a firm price within one business day.",
  "f.g1": "1 group", "f.g2": "2 groups", "tl.h": "Your specialist in professional coffee equipment in Tunisia", "tl.g1": "1-group machines", "tl.g2": "2-group machines", "tl.grinder": "Grinders", "tl.set": "Machine + grinder sets", "tl.water": "Water filtration", "tl.tools": "Barista tools", "tl.install": "Installation", "tl.train": "Barista training", "tl.care": "Service and parts", "tl.acad": "Academy", "tl.models": "{n} model(s)", "tl.quote": "On quote", "tl.free": "Free", "tl.waterMsg": "I would like a water filtration / softening solution for my machine.", "tl.toolsMsg": "I am looking for barista tools (tamper, milk pitcher, scale, brushes…).", "tl.careMsg": "I would like maintenance or spare parts for my machine.", "tl.installMsg": "I would like a site visit to install a machine.", "f.all": "all", "f.machine": "espresso machines", "f.grinder": "grinders",
  "type.machine": "Espresso machine", "type.grinder": "Coffee grinder",
  from: "from", view: "View {n}",
  "cmp.label": "Compare", "cmp.h2": "find your machine",
  "cmp.lede": "Rule of thumb: one group up to about 150 cups a day, two groups beyond that. Steam boiler size matters if you serve a lot of milk drinks.",
  "cmp.type": "Type", "cmp.price": "Price incl. VAT",
  "nav.learn": "academy", "nav.videos": "videos", "nav.aria": "Sections", "ac.label": "Formosa Academy", "ac.bandH": "learn espresso, lesson by lesson", "ac.bandP": "From coffee basics to machine care: short lessons, on video or written, in the order a barista learns them, with an exercise at every step.", "ac.start": "Start the lessons", "ac.resume": "Resume: lesson {i}", "ac.h2": "Learn espresso, lesson by lesson", "ac.lede": "{n} lessons in {l} levels, from coffee basics to machine care: {v} on video, the rest written, each with key points and an exercise. Free, at your own pace: your progress is saved on this device.", "ac.lang": "Videos are in Arabic, chosen from recognised baristas. Summaries, key points and exercises written by Formosa Espresso.", "ac.progress": "{d} / {n} lessons done", "ac.chap": "Chapter {i}", "ac.count": "{n} lesson(s)", "ac.lesson": "Lesson {i}", "ac.seen": "Done", "ac.level": "Level {i}", "ac.readFull": "Read the lesson", "ac.essentiel": "Key points", "ac.exercise": "Counter exercise", "ac.written": "Written lesson", "ac.more": "Further reading", "ac.moreNote": "Articles from Qavashop Academy, in English.", "ac.next": "Next lesson", "ac.by": "Video: {c}", "ac.play": "Play lesson {i}: {t}", "ac.reset": "Reset", "ac.kitH": "What you need", "ac.kitP": "To follow the lessons properly:", "ac.kit": "An espresso machine with a 58 mm portafilter|A flat-burr grinder with fine adjustment|A 58 mm tamper and a scale with timer|A stainless milk pitcher|A water softener (water in Tunisia is hard)", "ac.seeMachines": "See the machines", "ac.trainH": "Learn on your own machine", "ac.trainP": "At installation, we train your team on site: grinder setup for your coffee, extraction, milk and daily cleaning.", "ac.trainBtn": "Request training", "ac.trainMsg": "I would like on-site barista training.", "vid.label": "Videos", "vid.h2": "see the machines in action", "vid.lede": "Overview, everyday use and maintenance of our machines.", "vid.credit": "Videos by Koryaiko Philippine, played from YouTube.", "vid.play": "Play video: {t}", "vid.yt": "Watch on YouTube", "vid.model": "View the {n}", "sh.video": "Watch the video", "cmp.open": "Compare all specifications", "done.title": "Request sent", "done.titleFail": "One last step", "done.wait": "Sending your request…", "done.ok": "Thank you {n}! Your request has reached us. We will reply within one business day on {p}.", "done.fail": "Thank you {n}. The automatic sending did not go through: please send the message that opened, or write to us on WhatsApp at {w}.", "done.wa": "A pre-filled WhatsApp chat also opened: press Send to talk to us directly.", "done.mail": "A pre-filled e-mail also opened in your mail app: send it if you want to keep a copy.", "done.recap": "Your request", "done.again": "Send another request",
  "brand.alt": "FE-120 Duo machine and grinder in a café", "brand.label": "Our machines", "brand.h2": "Chinese quality, chosen for Tunisia.",
  "brand.lede": "We import high-quality Chinese espresso machines, sourced directly from specialist factories. Every model in the range is chosen for its reliability behind the counter and its value for money.",
  "brand.dt1": "Boilers", "brand.dd1": "Dual and multi-boiler systems, including the saturated E61 group.",
  "brand.dt2": "Temperature", "brand.dd2": "PID control across the range, dual PID on two-group machines.",
  "brand.dt3": "Selection", "brand.dd3": "Factories visited in person, models tested before they join the range.",
  "brand.dt4": "Service", "brand.dd4": "Installation, training, parts and servicing handled in Tunisia.",
  "svc.label": "Services", "svc.h2": "from delivery to the first espresso", "svc.lede": "A single point of contact in Tunisia, before and after your purchase.",
  "svc.1l": "01 · Advice", "svc.1h": "site visit", "svc.1p": "Cups per day, counter space, water supply and power line: we size the equipment with you.",
  "svc.2l": "02 · Installation", "svc.2h": "commissioning", "svc.2p": "Water and drain connection, water softener, group setup and grinder calibration on your coffee.",
  "svc.3l": "03 · Training", "svc.3h": "barista training", "svc.3p": "Dosing, extraction, milk texturing and daily cleaning, on site with your team.",
  "svc.4l": "04 · After-sales", "svc.4h": "service and parts", "svc.4p": "Preventive maintenance, descaling and wear parts in stock: gaskets, shower screens, burrs.",
  "faq.label": "Frequently asked questions", "faq.h2": "before you order",
  "faq.q1": "Do you deliver everywhere in Tunisia?", "faq.a1": "Yes: Greater Tunis, Cap Bon, the Sahel, Sfax, Djerba and the rest of the country. Costs and lead times are stated on the quote.",
  "faq.q2": "Do I need a special electrical installation?", "faq.a2": "All our machines run on 220 V single-phase. Two-group machines draw 4200 W and need a dedicated line; one-group machines range from 2900 to 3200 W. A water connection and a drain are required, except for the FE-110 Mini, which can also run from its tank. We recommend a water softener and a voltage regulator.",
  "faq.q3": "What does the warranty cover?", "faq.a3": "The 2-year manufacturer warranty covers manufacturing defects. Wear parts and limescale-related failures are excluded.",
  "faq.q4": "Why a price range?", "faq.a4": "The firm price depends on colour, exchange rate and customs duties at the time of import. We send it within one business day of your request.",
  "faq.q5": "Which payment methods do you accept?", "faq.a5": "Online: order from a product page and pay cash to the courier on delivery. For an order over 4,000 DT, a 10% deposit by bank transfer is required before shipping. Delivery: accessories 7 DT, grinder 20 DT, machine 50 DT. On quote: bank transfer, cheque or cash, with a VAT invoice for every order. For opening packs: 5% off when you pay everything on order, or a 40% deposit then 12 or 24 monthly payments, by bills of exchange or transfer, subject to approval.",
    "ct.label": "Contact", "ct.h2": "let’s talk about your counter",
  "ct.lede": "Tell us which model interests you and your city: we reply within one business day with a firm price.",
  "ct.email": "E-mail", "ct.phone": "Phone · WhatsApp", "ct.showroom": "Address · showroom", "ct.showroomV": "Shop No. 03, Résidence Nablus, Manouba, Tunisia · demonstrations by appointment", "ct.hours": "Opening hours", "ct.hoursV": "Monday to Saturday, 9 am – 6 pm", "ct.hoursSun": "Sunday: closed", "ct.mapShow": "Show the map", "ct.mapNote": "Loads Google Maps", "ct.dir": "Directions", "ct.mapTitle": "Map to Formosa Espresso, Manouba", "ct.copy": "Copy",
  "f.model": "Model", "f.name": "Name", "f.phone": "Phone", "f.type": "Business type", "f.city": "City", "f.email": "E-mail (optional)", "f.project": "Your project",
  "t.cafe": "Café / tea room", "t.resto": "Restaurant", "t.hotel": "Hotel", "t.kiosk": "Coffee shop / kiosk", "t.office": "Office", "t.reseller": "Reseller",
  "f.msgPh": "E.g. opening a café in Sousse, around 200 cups a day.",
  "f.small": "Your request reaches us directly. With WhatsApp, a pre-filled chat also opens.", "f.send": "Send request", "wa.floatShort": "WhatsApp", "done.form": "For an even faster answer, write to us on WhatsApp at {w}.", "done.failForm": "Sorry {n}, your request could not be sent. Check your connection and try again, or write to us on WhatsApp at {w}.", "done.titleFailForm": "Not sent", "done.retry": "Try again", "wa.float": "Chat on WhatsApp", "wa.floatMsg": "Hello Formosa Espresso, I have a question about your machines.",
  "f.wa": "Send via WhatsApp", "f.mail": "By e-mail", "f.advise": "Not sure yet, advise me", "f.toAdvise": "to be advised",
  "msg.hello": "Hello Formosa Espresso,", "msg.quote": "I would like a quote.", "msg.subject": "Quote request — {m}",
  "msg.waQuote": "Hello Formosa Espresso, I would like a quote for the {n} ({p} incl. VAT).",
  "toast.wa": "Your request is opening in WhatsApp.", "toast.mail": "Your request is opening in your e-mail app.", "toast.sent": "Thank you! Your request has been sent to us. We will reply within one business day.", "toast.copied": "Copied: {t}", "toast.select": "Text selected, copy it.",
  "sh.close": "Close", "sh.price": "Indicative price incl. VAT", "sh.quote": "Request a quote", "sh.wa": "WhatsApp",
  "sh.photo": "Photo {i}", "sh.photoProd": "Product photo", "sh.photoScene": "Photo in use", "sh.inUse": "{n} in use",
  "ft.tag": "Professional espresso machines and grinders imported from China for cafés, restaurants and hotels in Tunisia.",
  "ft.range": "Range", "ft.services": "Services", "ft.contact": "Contact",
  "ft.l1": "Installation", "ft.l2": "Barista training", "ft.l3": "Service and parts", "ft.l5": "FAQ",
  "ft.city": "Shop No. 03, Résidence Nablus, Manouba, Tunisia", "ft.hours": "Mon – Sat, 9 am – 6 pm · Sun closed",
  "ft.legal1": "© 2026 Formosa Espresso. All rights reserved.",
  "ft.legal2": "Photos for illustration only.",
  cur: "TND"
},
ar: {
  metaTitle: "آلات إسبريسو احترافية في تونس | Formosa Espresso",
  metaDesc: "آلات إسبريسو ومطاحن قهوة احترافية مستوردة من الصين ومختارة لجودتها: مجموعة واحدة ومجموعتان، أسعار بالدينار، توصيل وتركيب وتدريب باريستا وصيانة.",
  langAria: "اللغة",
  util1: "توصيل وتركيب وتكوين في كامل أنحاء تونس",
  util2: "عرض سعر نهائي في أجل يوم عمل · مورّد مباشر",
  menu: "القائمة",
  "nav.machines": "آلات الإسبريسو", "nav.grinders": "المطاحن", "nav.compare": "مقارنة", "nav.services": "الخدمات", "nav.brand": "آلاتنا", "nav.contact": "اتصل بنا",
  "cta.quote": "اطلب عرض سعر",
  "hero.aria": "آلاتنا", "hero.dots": "اختر صورة", "hero.prev": "الصورة السابقة", "hero.next": "الصورة التالية", "hero.prevGlyph": "→", "hero.nextGlyph": "←",
  "hero.of": "{i} من {n}", "hero.img": "صورة {i}", "hero.cta": "اكتشف {n}",
  "intro.label": "Formosa Espresso · تونس",
  "intro.h2": "مشرب احترافي بلا تنازلات.",
  "intro.big": "نستورد آلات إسبريسو ومطاحن صينية عالية الجودة، ونركّبها ونتولّى صيانتها لفائدة المقاهي والمطاعم والنزل في تونس. غلايتان، مضخة دوّارة، مجموعة 58 mm: تجهيزات مقهى حقيقي بسعر في المتناول.",
  fact1: "حامل فلتر احترافي", fact2: "أحادي الطور، دون حاجة إلى ثلاثي الطور", fact3b: "سنتان", fact3: "ضمان المصنّع",
  "cat.aria": "الأصناف",
  "cat1.alt": "آلة إسبريسو FE-210 Classic على مشرب مقهى", "cat1.label": "6 موديلات · مجموعة أو مجموعتان", "cat1.h3": "آلات إسبريسو احترافية",
  "cat2.alt": "باريستا يستعمل مطحنة FG-83", "cat2.label": "شفرات مسطحة 83 mm", "cat2.h3": "مطاحن القهوة",
  discover: "اكتشف",
  "range.label": "التشكيلة", "range.h2": "اختر تجهيزاتك", "range.filterAria": "تصفية التشكيلة",
  "range.note": "أسعار تقديرية بالدينار التونسي، شاملة للأداء على القيمة المضافة، دون احتساب التوصيل والتركيب. يتغيّر السعر حسب اللون وسعر الصرف والمعاليم الديوانية عند الطلب، ونؤكد لك سعرًا نهائيًا في أجل يوم عمل واحد.",
  "f.g1": "مجموعة واحدة", "f.g2": "مجموعتان", "tl.h": "متخصّصك في معدّات القهوة الاحترافية في تونس", "tl.g1": "آلات بمجموعة واحدة", "tl.g2": "آلات بمجموعتين", "tl.grinder": "المطاحن", "tl.set": "طقم آلة ومطحنة", "tl.water": "تصفية الماء", "tl.tools": "أدوات الباريستا", "tl.install": "التركيب", "tl.train": "تكوين الباريستا", "tl.care": "الصيانة وقطع الغيار", "tl.acad": "الأكاديمية", "tl.models": "عدد الموديلات: {n}", "tl.quote": "حسب الطلب", "tl.free": "مجانًا", "tl.waterMsg": "أرغب في حلّ لتصفية الماء أو تليينه لآلتي.", "tl.toolsMsg": "أبحث عن أدوات باريستا (كابس، إبريق حليب، ميزان، فُرش…).", "tl.careMsg": "أرغب في صيانة أو قطع غيار لآلتي.", "tl.installMsg": "أرغب في زيارة فنية لتركيب آلة.", "f.all": "الكل", "f.machine": "آلات الإسبريسو", "f.grinder": "المطاحن",
  "type.machine": "آلة إسبريسو", "type.grinder": "مطحنة قهوة",
  from: "ابتداءً من", view: "عرض {n}",
  "cmp.label": "قارن", "cmp.h2": "اعثر على آلتك",
  "cmp.lede": "قاعدة عامة: مجموعة واحدة حتى نحو 150 فنجانًا يوميًا، ومجموعتان لما يزيد عن ذلك. ويهمّ حجم غلاية البخار إن كنت تقدّم الكثير من المشروبات بالحليب.",
  "cmp.type": "النوع", "cmp.price": "السعر بكل الأداءات",
  "nav.learn": "الأكاديمية", "nav.videos": "فيديوهات", "nav.aria": "الأقسام", "ac.label": "أكاديمية Formosa", "ac.bandH": "تعلّم الإسبريسو درسًا بدرس", "ac.bandP": "من أساسيات البن إلى صيانة الآلة: دروس قصيرة بالفيديو أو مكتوبة، بالترتيب الذي يتعلّم به الباريستا، مع تمرين في كل خطوة.", "ac.start": "ابدأ الدروس", "ac.resume": "تابع: الدرس {i}", "ac.h2": "تعلّم الإسبريسو درسًا بدرس", "ac.lede": "{n} درسًا في {l} مستويات، من أساسيات البن إلى صيانة الآلة: {v} بالفيديو والباقي مكتوبة، ولكلٍّ منها خلاصة وتمرين. مجانًا وبالوتيرة التي تناسبك: يُحفظ تقدّمك على هذا الجهاز.", "ac.lang": "الفيديوهات باللغة العربية من باريستا معروفين. الملخّصات والخلاصات والتمارين من إعداد Formosa Espresso.", "ac.progress": "الدروس المنجزة: {d} / {n}", "ac.chap": "الفصل {i}", "ac.count": "عدد الدروس: {n}", "ac.lesson": "الدرس {i}", "ac.seen": "أنهيته", "ac.level": "المستوى {i}", "ac.readFull": "اقرأ الدرس", "ac.essentiel": "الخلاصة", "ac.exercise": "تمرين على المشرب", "ac.written": "درس مكتوب", "ac.more": "للمزيد من القراءة", "ac.moreNote": "مقالات من أكاديمية Qavashop، باللغة الإنجليزية.", "ac.next": "الدرس التالي", "ac.by": "الفيديو: {c}", "ac.play": "تشغيل الدرس {i}: {t}", "ac.reset": "إعادة الضبط", "ac.kitH": "ما تحتاجه", "ac.kitP": "لمتابعة الدروس في ظروف جيدة:", "ac.kit": "آلة إسبريسو بحامل فلتر 58 mm|مطحنة بشفرات مسطحة وضبط دقيق|كابس 58 mm وميزان بمؤقّت|إبريق حليب من الستانلس|مُليّن للماء (الماء في تونس كلسي)", "ac.seeMachines": "عرض الآلات", "ac.trainH": "تعلّم على آلتك الخاصة", "ac.trainP": "عند التركيب، ندرّب فريقك في عين المكان: ضبط المطحنة على قهوتك، الاستخلاص، الحليب والتنظيف اليومي.", "ac.trainBtn": "اطلب تكوينًا", "ac.trainMsg": "أرغب في تكوين باريستا في عين المكان.", "vid.label": "فيديوهات", "vid.h2": "شاهد الآلات أثناء العمل", "vid.lede": "تقديم آلاتنا واستعمالها وصيانتها.", "vid.credit": "فيديوهات من Koryaiko Philippine، تُعرض من يوتيوب.", "vid.play": "تشغيل الفيديو: {t}", "vid.yt": "شاهد على يوتيوب", "vid.model": "عرض {n}", "sh.video": "شاهد الفيديو", "cmp.open": "قارن كل المواصفات", "done.title": "تم إرسال طلبك", "done.titleFail": "خطوة أخيرة", "done.wait": "جارٍ إرسال طلبك…", "done.ok": "شكرًا {n}! وصلنا طلبك، وسنردّ عليك في أجل يوم عمل على الرقم {p}.", "done.fail": "شكرًا {n}. لم يتم الإرسال التلقائي: يُرجى إرسال الرسالة التي فُتحت، أو مراسلتنا عبر واتساب على {w}.", "done.wa": "فُتحت أيضًا محادثة واتساب جاهزة: اضغط على «إرسال» للتحدث معنا مباشرة.", "done.mail": "فُتحت أيضًا رسالة بريد إلكتروني جاهزة في تطبيقك: أرسلها إن أردت الاحتفاظ بنسخة.", "done.recap": "طلبك", "done.again": "إرسال طلب آخر",
  "brand.alt": "آلة FE-120 Duo ومطحنة في مقهى", "brand.label": "آلاتنا", "brand.h2": "جودة صينية، مختارة لتونس.",
  "brand.lede": "نستورد آلات إسبريسو صينية عالية الجودة، نختارها مباشرة من مصانع متخصصة. كل طراز في التشكيلة مختار لموثوقيته في المشرب ولقيمته مقابل سعره.",
  "brand.dt1": "الغلايات", "brand.dd1": "أنظمة غلايتين وغلايات متعددة، منها مجموعة E61 المشبّعة.",
  "brand.dt2": "الحرارة", "brand.dd2": "تحكم PID في كامل التشكيلة، وPID مزدوج في آلات المجموعتين.",
  "brand.dt3": "الاختيار", "brand.dd3": "مصانع نزورها بأنفسنا، وطرازات نجرّبها قبل إدراجها في التشكيلة.",
  "brand.dt4": "الخدمة", "brand.dd4": "التركيب والتكوين وقطع الغيار والصيانة في تونس.",
  "svc.label": "الخدمات", "svc.h2": "من التوصيل إلى أول إسبريسو", "svc.lede": "محاور واحد في تونس، قبل الشراء وبعده.",
  "svc.1l": "01 · الاستشارة", "svc.1h": "زيارة فنية", "svc.1p": "عدد الفناجين يوميًا، مساحة المشرب، مدخل الماء والخط الكهربائي: نحدّد معك التجهيزات المناسبة.",
  "svc.2l": "02 · التركيب", "svc.2h": "التشغيل", "svc.2p": "ربط الماء والتصريف، ومُليّن الماء، وضبط المجموعات ومعايرة المطحنة على قهوتك.",
  "svc.3l": "03 · التكوين", "svc.3h": "تكوين الباريستا", "svc.3p": "الجرعات والاستخلاص وتحضير رغوة الحليب والتنظيف اليومي، في عين المكان مع فريقك.",
  "svc.4l": "04 · ما بعد البيع", "svc.4h": "الصيانة وقطع الغيار", "svc.4p": "صيانة وقائية، وإزالة الترسبات الكلسية، وقطع غيار متوفرة: الحشوات، وموزّعات الماء، والشفرات.",
  "faq.label": "الأسئلة الشائعة", "faq.h2": "قبل الطلب",
  "faq.q1": "هل توصلون إلى كامل أنحاء تونس؟", "faq.a1": "نعم: تونس الكبرى، والوطن القبلي، والساحل، وصفاقس، وجربة وبقية الولايات. تُحدَّد المعاليم والآجال في عرض السعر.",
  "faq.q2": "هل أحتاج إلى تركيز كهربائي خاص؟", "faq.a2": "تعمل جميع آلاتنا بتيار 220 V أحادي الطور. تستهلك آلات المجموعتين 4200 W ويجب ربطها بخط مخصّص، أما آلات المجموعة الواحدة فبين 2900 و3200 W. يلزم ربط بالماء وتصريف، باستثناء FE-110 Mini التي تعمل أيضًا بخزانها. ننصح بمُليّن للماء ومنظّم للتيار الكهربائي.",
  "faq.q3": "ماذا يشمل الضمان؟", "faq.a3": "يغطي ضمان المصنّع لمدة سنتين عيوب التصنيع. ولا يشمل قطع الاستهلاك والأعطال الناتجة عن الترسبات الكلسية.",
  "faq.q4": "لماذا يُعرض السعر في شكل نطاق؟", "faq.a4": "يرتبط السعر النهائي باللون وسعر الصرف والمعاليم الديوانية عند التوريد. نرسله إليك في أجل يوم عمل من طلبك.",
  "faq.q5": "ما هي طرق الدفع المقبولة؟", "faq.a5": "عبر الموقع: اطلب من صفحة المنتج وادفع نقدًا لعون التوصيل عند الاستلام. بالنسبة للطلبات التي تفوق 4000 د.ت، تُطلب تسبقة 10% بتحويل بنكي قبل الشحن. التوصيل: الإكسسوارات 7 د.ت، المطحنة 20 د.ت، الآلة 50 د.ت. حسب عرض السعر: تحويل بنكي أو صك أو نقدًا، مع فاتورة بالأداءات لكل طلب. بالنسبة لباقات الافتتاح: تخفيض 5% عند دفع كامل المبلغ مع الطلب، أو تسبقة 40% ثم 12 أو 24 قسطًا شهريًا، بالكمبيالات أو بالتحويل، مع مراعاة قبول الملف.",
    "ct.label": "اتصل بنا", "ct.h2": "لنتحدث عن مشروعك",
  "ct.lede": "أخبرنا بالموديل الذي يهمّك ومدينتك: نردّ عليك في أجل يوم عمل بسعر نهائي.",
  "ct.email": "البريد الإلكتروني", "ct.phone": "الهاتف · واتساب", "ct.showroom": "العنوان · صالة العرض", "ct.showroomV": "المحل رقم 03، إقامة نابلس، منوبة، تونس · عرض تجريبي بموعد مسبق", "ct.hours": "أوقات العمل", "ct.hoursV": "من الاثنين إلى السبت، 9:00 – 18:00", "ct.hoursSun": "الأحد: مغلق", "ct.mapShow": "عرض الخريطة", "ct.mapNote": "يتم تحميل خرائط Google", "ct.dir": "الاتجاهات", "ct.mapTitle": "خريطة الوصول إلى Formosa Espresso، منوبة", "ct.copy": "نسخ",
  "f.model": "الموديل", "f.name": "الاسم", "f.phone": "الهاتف", "f.type": "نوع المؤسسة", "f.city": "المدينة", "f.email": "البريد الإلكتروني (اختياري)", "f.project": "مشروعك",
  "t.cafe": "مقهى / صالون شاي", "t.resto": "مطعم", "t.hotel": "نزل", "t.kiosk": "كوفي شوب / كشك", "t.office": "مكتب", "t.reseller": "موزّع",
  "f.msgPh": "مثال: افتتاح مقهى في سوسة، نحو 200 فنجان يوميًا.",
  "f.small": "يصلنا طلبك مباشرة، ومع واتساب تُفتح أيضًا محادثة جاهزة.", "f.send": "أرسل الطلب", "wa.floatShort": "واتساب", "done.form": "للحصول على ردّ أسرع، راسلنا عبر واتساب على {w}.", "done.failForm": "عذرًا {n}، تعذّر إرسال طلبك. تحقّق من اتصالك وأعد المحاولة، أو راسلنا عبر واتساب على {w}.", "done.titleFailForm": "لم يتم الإرسال", "done.retry": "إعادة المحاولة", "wa.float": "راسلنا على واتساب", "wa.floatMsg": "مرحبًا Formosa Espresso، لديّ سؤال حول آلاتكم.",
  "f.wa": "أرسل عبر واتساب", "f.mail": "عبر البريد الإلكتروني", "f.advise": "لم أقرّر بعد، انصحوني", "f.toAdvise": "أرجو النصيحة",
  "msg.hello": "مرحبًا Formosa Espresso،", "msg.quote": "أرغب في عرض سعر.", "msg.subject": "طلب عرض سعر — {m}",
  "msg.waQuote": "مرحبًا Formosa Espresso، أرغب في عرض سعر لـ {n} ({p} بكل الأداءات).",
  "toast.wa": "يُفتح طلبك في واتساب.", "toast.mail": "يُفتح طلبك في تطبيق البريد الإلكتروني.", "toast.sent": "شكرًا! تم إرسال طلبك إلينا. سنردّ عليك في أجل يوم عمل.", "toast.copied": "تم النسخ: {t}", "toast.select": "تم تحديد النص، انسخه.",
  "sh.close": "إغلاق", "sh.price": "السعر التقديري بكل الأداءات", "sh.quote": "اطلب عرض سعر", "sh.wa": "واتساب",
  "sh.photo": "صورة {i}", "sh.photoProd": "صورة المنتج", "sh.photoScene": "صورة أثناء الاستعمال", "sh.inUse": "{n} أثناء الاستعمال",
  "ft.tag": "آلات إسبريسو ومطاحن احترافية مستوردة من الصين للمقاهي والمطاعم والنزل في تونس.",
  "ft.range": "التشكيلة", "ft.services": "الخدمات", "ft.contact": "اتصل بنا",
  "ft.l1": "التركيب", "ft.l2": "تكوين الباريستا", "ft.l3": "الصيانة وقطع الغيار", "ft.l5": "الأسئلة الشائعة",
  "ft.city": "المحل رقم 03، إقامة نابلس، منوبة، تونس", "ft.hours": "الاثنين – السبت، 9:00 – 18:00 · الأحد مغلق",
  "ft.legal1": "© 2026 Formosa Espresso. جميع الحقوق محفوظة.",
  "ft.legal2": "الصور للتوضيح فقط.",
  cur: "د.ت"
}
};

/* Libellés des caractéristiques techniques */
const SPEC_LABELS = {
  fr: { groups:"Groupes", group:"Groupe", boilers:"Chaudières", dosing:"Dosage", temp:"Température", pump:"Pompe", controls:"Commandes", gauges:"Manomètres", power:"Puissance", weight:"Poids net", dims:"Dimensions", lighting:"Éclairage", colors:"Coloris", pressure:"Pression", steam:"Vapeur", water:"Eau", grinderIncl:"Moulin inclus", burrs:"Meules", adjust:"Réglage", hopper:"Trémie", antistatic:"Anti-statique", motor:"Moteur" },
  en: { groups:"Groups", group:"Group", boilers:"Boilers", dosing:"Dosing", temp:"Temperature", pump:"Pump", controls:"Controls", gauges:"Gauges", power:"Power", weight:"Net weight", dims:"Dimensions", lighting:"Lighting", colors:"Colours", pressure:"Pressure", steam:"Steam", water:"Water", grinderIncl:"Grinder included", burrs:"Burrs", adjust:"Adjustment", hopper:"Hopper", antistatic:"Anti-static", motor:"Motor" },
  ar: { groups:"المجموعات", group:"المجموعة", boilers:"الغلايات", dosing:"الجرعات", temp:"الحرارة", pump:"المضخة", controls:"التحكم", gauges:"مقاييس الضغط", power:"القدرة", weight:"الوزن الصافي", dims:"الأبعاد", lighting:"الإضاءة", colors:"الألوان", pressure:"الضغط", steam:"البخار", water:"الماء", grinderIncl:"المطحنة المرفقة", burrs:"الشفرات", adjust:"ضبط النعومة", hopper:"حاوية الحبوب", antistatic:"مضاد للكهرباء الساكنة", motor:"المحرك" }
};

/* Valeurs réutilisées */
const L3 = (fr, en, ar) => ({ fr, en, ar });
const kg = v => L3(v + " kg", v.replace(",", ".") + " kg", v + " kg");
const V = {
  groups2: L3("2 groupes complexes, porte-filtre 58 mm", "2 commercial groups, 58 mm portafilter", "مجموعتان احترافيتان، حامل فلتر 58 mm"),
  group1: L3("1 groupe complexe, porte-filtre 58 mm", "1 commercial group, 58 mm portafilter", "مجموعة احترافية واحدة، حامل فلتر 58 mm"),
  flow: L3("Débitmètre, doses programmables", "Flowmeter, programmable doses", "عدّاد تدفق، جرعات قابلة للبرمجة"),
  dpid: L3("Double PID", "Dual PID", "PID مزدوج"),
  rotary: L3("Rotative", "Rotary", "دوّارة"),
  gaugesCS: L3("Café et vapeur", "Coffee and steam", "القهوة والبخار"),
  cotton: L3("Blanc coton", "Cotton white", "أبيض قطني"),
  ink: L3("Noir encre", "Ink black", "أسود حبري")
};

const PRODUCTS = [
{ id:"fe220", cat:"machine", name:"FE-220 Pro", img:"FE220", gallery:["fe220-1","fe220-2","fe220-3","fe220-4","fe220-5"], hero:"fe220-2", price:[9690,11790],
  kicker: L3("2 groupes · débitmètre", "2 groups · flowmeter", "مجموعتان · عدّاد تدفق"),
  badge: L3("Haut de gamme", "Premium", "الفئة الممتازة"),
  tagline: L3("deux groupes, doses programmées.", "two groups, programmed doses.", "مجموعتان، جرعات مبرمجة."),
  desc: L3("La machine 2 groupes la plus complète de notre sélection : deux chaudières café indépendantes, une grande chaudière vapeur et un débitmètre pour programmer chaque dose. Pensée pour les cafés à fort débit qui veulent une tasse identique d’un barista à l’autre.",
    "The most complete two-group machine in our selection: two independent coffee boilers, a large steam boiler and a flowmeter to programme every dose. Built for busy cafés that want the same cup from one barista to the next.",
    "أكمل آلة بمجموعتين في تشكيلتنا: غلايتا قهوة مستقلتان، وغلاية بخار كبيرة، وعدّاد تدفق لبرمجة كل جرعة. مصمّمة للمقاهي ذات الإقبال الكبير التي تريد الفنجان نفسه مهما تغيّر الباريستا."),
  specs: [["groups", V.groups2], ["boilers", L3("2 × 550 ml café + 5,5 L vapeur", "2 × 550 ml coffee + 5.5 L steam", "2 × 550 ml للقهوة + 5,5 L للبخار")], ["dosing", V.flow],
    ["temp", L3("Double PID, réglage par groupe", "Dual PID, per-group setting", "PID مزدوج، ضبط لكل مجموعة")], ["pump", V.rotary],
    ["controls", L3("2 écrans tactiles, mode électronique ou manuel ; préréglages température, pré-infusion, débit et eau chaude", "2 touchscreens, electronic or manual mode; presets for temperature, pre-infusion, flow and hot water", "شاشتا لمس، وضع إلكتروني أو يدوي؛ إعدادات مسبقة للحرارة والنقع المسبق والتدفق والماء الساخن")], ["gauges", V.gaugesCS],
    ["power", "4200 W · 220 V · 50 Hz"], ["weight", kg("55,2")], ["dims", "678 × 528 × 550 mm"],
    ["lighting", L3("Panneau latéral et logo lumineux LED", "LED-lit side panel and logo", "لوحة جانبية وشعار بإضاءة LED")],
    ["colors", L3("Blanc coton, noir", "Cotton white, black", "أبيض قطني، أسود")]] },
{ id:"fe130", cat:"machine", name:"FE-130 Flow", img:"FE130", price:[6600,8500],
  kicker: L3("1 groupe · E61 saturé", "1 group · saturated E61", "مجموعة واحدة · E61 مشبّعة"),
  badge: L3("Haut de gamme", "Premium", "الفئة الممتازة"),
  tagline: L3("la pression, entre vos mains.", "pressure, in your hands.", "الضغط بين يديك."),
  desc: L3("Un groupe E61 saturé et une palette de débit pour régler à la main la pré-infusion et la pression d’extraction. Le choix des coffee-shops de spécialité qui travaillent des cafés de torréfaction claire.",
    "A saturated E61 group and a flow paddle to set pre-infusion and extraction pressure by hand. The choice of specialty coffee shops working with light-roast coffees.",
    "مجموعة E61 مشبّعة وذراع للتحكم في التدفق لضبط النقع المسبق وضغط الاستخلاص يدويًا. خيار محلات القهوة المختصة التي تعمل على البنّ ذي التحميص الفاتح."),
  specs: [["group", L3("E61 saturé, porte-filtre 58 mm", "Saturated E61, 58 mm portafilter", "E61 مشبّعة، حامل فلتر 58 mm")],
    ["boilers", L3("300 ml café + 5,25 L vapeur à échangeur", "300 ml coffee + 5.25 L heat-exchanger steam", "300 ml للقهوة + 5,25 L للبخار بمبادل حراري")],
    ["pressure", L3("Variable par palette de débit (pré-infusion et extraction)", "Variable via flow paddle (pre-infusion and extraction)", "متغيّر عبر ذراع التدفق (نقع مسبق واستخلاص)")],
    ["temp", "PID"], ["pump", V.rotary], ["steam", L3("Mode manuel ou automatique", "Manual or automatic mode", "وضع يدوي أو آلي")],
    ["gauges", L3("Café, vapeur, pompe et eau du réseau", "Coffee, steam, pump and mains water", "القهوة، البخار، المضخة وماء الشبكة")],
    ["power", "2900 W · 220 V · 50 Hz"], ["weight", kg("45,1")], ["dims", "520 × 580 × 487 mm"],
    ["colors", L3("Blanc ivoire", "Ivory white", "أبيض عاجي")]] },
{ id:"fe210", cat:"machine", name:"FE-210 Classic", img:"FE210", price:[5900,7200],
  kicker: L3("2 groupes · classique", "2 groups · classic", "مجموعتان · كلاسيكية"),
  tagline: L3("la vapeur en grand volume.", "steam, in high volume.", "بخار بكميات كبيرة."),
  desc: L3("La 2 groupes traditionnelle : une grande chaudière vapeur de 10,5 L à échangeur pour enchaîner les cappuccinos en plein service, et deux chaudières café à température contrôlée.",
    "The traditional two-group: a large 10.5 L heat-exchanger steam boiler to keep cappuccinos coming through a busy service, and two temperature-controlled coffee boilers.",
    "آلة المجموعتين التقليدية: غلاية بخار كبيرة سعتها 10,5 L بمبادل حراري لتحضير الكابتشينو دون انقطاع في أوقات الذروة، وغلايتا قهوة بحرارة مضبوطة."),
  specs: [["groups", V.groups2], ["boilers", L3("2 × 550 ml café + 10,5 L vapeur à échangeur", "2 × 550 ml coffee + 10.5 L heat-exchanger steam", "2 × 550 ml للقهوة + 10,5 L للبخار بمبادل حراري")],
    ["temp", V.dpid], ["pump", V.rotary], ["controls", L3("Boutons programmables, 2 écrans", "Programmable buttons, 2 displays", "أزرار قابلة للبرمجة، شاشتان")],
    ["steam", L3("Lance rotative, vapeur sèche", "Swivel wand, dry steam", "ذراع بخار دوّار، بخار جاف")], ["gauges", V.gaugesCS],
    ["power", "4200 W · 220 V · 50 Hz"], ["weight", kg("50,3")], ["dims", "850 × 565 × 532 mm"], ["colors", V.ink]] },
{ id:"fe120", cat:"machine", name:"FE-120 Duo", img:"FE120", price:[5200,6600],
  kicker: L3("1 groupe · double chaudière", "1 group · dual boiler", "مجموعة واحدة · غلايتان"),
  tagline: L3("un groupe, deux chaudières.", "one group, two boilers.", "مجموعة واحدة، غلايتان."),
  desc: L3("Une machine 1 groupe de vrai comptoir : chaudière vapeur de 5,5 L pour les boissons lactées, pompe rotative et débitmètre pour des doses programmées. Idéale pour un café de quartier ou un salon de thé.",
    "A true counter-grade one-group machine: a 5.5 L steam boiler for milk drinks, a rotary pump and a flowmeter for programmed doses. Ideal for a neighbourhood café or a tea room.",
    "آلة بمجموعة واحدة بمستوى احترافي حقيقي: غلاية بخار سعتها 5,5 L للمشروبات بالحليب، ومضخة دوّارة، وعدّاد تدفق لجرعات مبرمجة. مثالية لمقهى الحيّ أو صالون الشاي."),
  specs: [["group", V.group1], ["boilers", L3("550 ml café + 5,5 L vapeur", "550 ml coffee + 5.5 L steam", "550 ml للقهوة + 5,5 L للبخار")], ["dosing", V.flow],
    ["temp", "PID"], ["pump", V.rotary], ["controls", L3("Écran tactile, mode électronique ou manuel", "Touchscreen, electronic or manual mode", "شاشة لمس، وضع إلكتروني أو يدوي")],
    ["gauges", V.gaugesCS], ["power", "3200 W · 220 V · 50 Hz"], ["weight", kg("43,9")], ["dims", "473 × 528 × 550 mm"], ["colors", V.cotton]] },
{ id:"fe205", cat:"machine", name:"FE-205 Compact", img:"FE205", price:[6990,8490],
  kicker: L3("2 groupes · compact", "2 groups · compact", "مجموعتان · مدمجة"),
  badge: L3("Meilleur prix 2 groupes", "Best-value 2 groups", "أفضل سعر بمجموعتين"),
  tagline: L3("deux groupes, l’essentiel.", "two groups, the essentials.", "مجموعتان، الأساسيات."),
  desc: L3("La 2 groupes la plus abordable de la gamme : deux chaudières café indépendantes, une chaudière vapeur de 5,25 L et un poids contenu de 42,5 kg pour les comptoirs étroits.",
    "The most affordable two-group in the range: two independent coffee boilers, a 5.25 L steam boiler and a modest 42.5 kg for narrow counters.",
    "أقل آلة بمجموعتين سعرًا في التشكيلة: غلايتا قهوة مستقلتان، وغلاية بخار سعتها 5,25 L، ووزن معتدل يبلغ 42,5 kg يناسب المشارب الضيقة."),
  specs: [["groups", V.groups2], ["boilers", L3("2 × 550 ml café + 5,25 L vapeur", "2 × 550 ml coffee + 5.25 L steam", "2 × 550 ml للقهوة + 5,25 L للبخار")],
    ["temp", V.dpid], ["pump", V.rotary], ["controls", L3("Boutons multifonctions, 2 écrans ; préréglages température, temps d’extraction et eau chaude", "Multi-function buttons, 2 displays; presets for temperature, extraction time and hot water", "أزرار متعددة الوظائف، شاشتان؛ إعدادات مسبقة للحرارة وزمن الاستخلاص والماء الساخن")],
    ["steam", L3("Lance rotative universelle, vapeur sèche", "Universal swivel wand, dry steam", "ذراع بخار دوّار، بخار جاف")],
    ["gauges", L3("Café ×2 et vapeur", "Coffee ×2 and steam", "القهوة ×2 والبخار")],
    ["power", "4200 W · 220 V · 50 Hz"], ["weight", kg("42,5")], ["dims", "816 × 504 × 500 mm"], ["colors", V.ink]] },
{ id:"fe110", cat:"machine", name:"FE-110 Mini", img:"FE110", gallery:["fe110-1"], price:[3490,4190],
  kicker: L3("1 groupe · double chaudière · compacte", "1 group · dual boiler · compact", "مجموعة واحدة · غلايتان · مدمجة"),
  badge: L3("Nouveau", "New", "جديد"),
  tagline: L3("le vrai espresso, en petit format.", "real espresso, in a small footprint.", "إسبريسو حقيقي بحجم صغير."),
  desc: L3("Une machine 1 groupe compacte à deux chaudières : café, vapeur et eau chaude en même temps. Réservoir ou raccordement direct à l’eau, idéale pour bureaux, petits cafés, salons de thé et snacks.",
    "A compact one-group machine with two boilers: coffee, steam and hot water at the same time. Water tank or direct plumbing, ideal for offices, small cafés, tea rooms and snack bars.",
    "آلة مدمجة بمجموعة واحدة وغلايتين: قهوة وبخار وماء ساخن في الوقت نفسه. خزان ماء أو توصيل مباشر بالشبكة، مثالية للمكاتب والمقاهي الصغيرة وقاعات الشاي والمطاعم السريعة."),
  specs: [["group", L3("1 groupe", "1 group", "مجموعة واحدة")], ["boilers", L3("550 ml inox café + 1 L aluminium vapeur", "550 ml stainless coffee + 1 L aluminium steam", "550 ml فولاذ للقهوة + 1 L ألومنيوم للبخار")],
    ["pump", L3("Pompe italienne 15 bars", "Italian 15-bar pump", "مضخة إيطالية 15 bar")],
    ["steam", L3("Lance vapeur et eau chaude inox", "Stainless steam and hot-water wands", "أنبوبا بخار وماء ساخن من الفولاذ")],
    ["water", L3("Réservoir amovible 1,7 L ou remplissage automatique ; bac raccordable à la vidange", "Removable 1.7 L tank or automatic filling; drip tray can connect to a drain", "خزان قابل للنزع 1,7 L أو تعبئة آلية؛ صينية قابلة للتوصيل بالتصريف")],
    ["power", "2950–3000 W · 220 V · 50 Hz"], ["weight", kg("17")], ["dims", "345 × 485 × 432 mm"], ["colors", L3("Blanc", "White", "أبيض")]] },
{ id:"fg83", cat:"grinder", name:"FG-83", img:"FG83", price:[3090,3690],
  kicker: L3("Meules plates 83 mm · à la demande", "83 mm flat burrs · on demand", "شفرات مسطحة 83 mm · طحن عند الطلب"),
  tagline: L3("83 mm, à la demande.", "83 mm, on demand.", "83 mm، عند الطلب."),
  desc: L3("Un moulin à la demande à grandes meules plates de 83 mm : mouture rapide et régulière en plein service, écran tactile et technologie anti-statique pour un comptoir propre.",
    "An on-demand grinder with large 83 mm flat burrs: fast, consistent grinding through a busy service, a touchscreen and anti-static technology for a clean counter.",
    "مطحنة عند الطلب بشفرات مسطحة كبيرة قطرها 83 mm: طحن سريع ومنتظم في أوقات الذروة، مع شاشة لمس وتقنية مضادة للكهرباء الساكنة لمشرب نظيف."),
  specs: [["burrs", L3("Plates 83 mm, acier inoxydable italien", "83 mm flat, Italian stainless steel", "مسطحة 83 mm، فولاذ إيطالي مقاوم للصدأ")],
    ["adjust", L3("11 niveaux de mouture", "11 grind levels", "11 مستوى طحن")], ["hopper", L3("Trémie transparente", "Clear hopper", "خزان شفاف")],
    ["controls", L3("Écran LCD, minuterie dose simple / double, mode manuel", "LCD display, single / double dose timer, manual mode", "شاشة LCD، مؤقّت جرعة مفردة / مزدوجة، وضع يدوي")],
    ["antistatic", L3("Générateur plasma intégré", "Built-in plasma generator", "مولّد بلازما مدمج")],
    ["power", "1450 W · 220 V · 50 Hz"],
    ["weight", kg("7,8")], ["dims", "220 × 360 × 365 mm"],
    ["colors", L3("Blanc coton, blanc ivoire, gris brume", "Cotton white, ivory white, mist grey", "أبيض قطني، أبيض عاجي، رمادي ضبابي")]] },
{ id:"fg64", cat:"grinder", name:"FG-64", img:"FG64", gallery:["fg64-1"], price:[1290,1590],
  kicker: L3("Meules plates 64 mm · à la demande", "64 mm flat burrs · on demand", "شفرات مسطحة 64 mm · طحن عند الطلب"),
  badge: L3("Nouveau", "New", "جديد"),
  tagline: L3("64 mm, juste ce qu’il faut.", "64 mm, just what you need.", "64 mm، ما تحتاجه بالضبط."),
  desc: L3("Un moulin à la demande compact à meules plates de 64 mm, avec minuterie dose simple / double et générateur plasma anti-statique. Le compagnon idéal d’une machine 1 groupe ou d’un deuxième café.",
    "A compact on-demand grinder with 64 mm flat burrs, a single / double dose timer and an anti-static plasma generator. The ideal partner for a one-group machine or a second coffee.",
    "مطحنة مدمجة عند الطلب بشفرات مسطحة 64 mm، مع مؤقّت جرعة مفردة / مزدوجة ومولّد بلازما مضاد للكهرباء الساكنة. الرفيق المثالي لآلة بمجموعة واحدة أو لقهوة ثانية."),
  specs: [["burrs", L3("Plates 64 mm, acier inoxydable", "64 mm flat, stainless steel", "مسطحة 64 mm، فولاذ مقاوم للصدأ")],
    ["adjust", L3("Disque 0 à 10 (50 crans), bouton de déblocage", "0–10 dial (50 steps), push-button release", "قرص من 0 إلى 10 (50 درجة) بزر تحرير")], ["hopper", "280 g"],
    ["controls", L3("Minuterie dose simple / double ; souffleur pour usage dose unique", "Single / double dose timer; air blower for single-dose use", "مؤقّت جرعة مفردة / مزدوجة؛ منفاخ لاستعمال الجرعة الواحدة")],
    ["antistatic", L3("Générateur plasma intégré", "Built-in plasma generator", "مولّد بلازما مدمج")],
    ["power", "250 W · 220 V · 50 Hz"], ["weight", kg("5,4")], ["dims", "175 × 226 × 367 mm"]] }
];

const SLIDES = [
  { id:"fe220", label:L3("Nouveau · deux groupes", "New · two groups", "جديد · مجموعتان"), title:L3("deux groupes. une seule constance.", "two groups. one constant cup.", "مجموعتان. وجودة ثابتة."),
    text:L3("Débitmètre, doses programmées et double PID : la FE-220 Pro sert la même tasse d’un barista à l’autre.", "Flowmeter, programmed doses and dual PID: the FE-220 Pro serves the same cup from one barista to the next.", "عدّاد تدفق وجرعات مبرمجة وPID مزدوج: آلة FE-220 Pro تقدّم الفنجان نفسه مهما تغيّر الباريستا.") },
  { id:"fe130", label:L3("Groupe E61 saturé", "Saturated E61 group", "مجموعة E61 مشبّعة"), title:L3("la pression, entre vos mains.", "pressure, in your hands.", "الضغط بين يديك."),
    text:L3("Palette de débit, pré-infusion manuelle et chaudière vapeur de 5,25 L pour les cafés de spécialité.", "Flow paddle, manual pre-infusion and a 5.25 L steam boiler for specialty coffee.", "ذراع تدفق ونقع مسبق يدوي وغلاية بخار سعتها 5,25 L للقهوة المختصة.") },
  { id:"fg83", label:L3("Moulin à la demande", "On-demand grinder", "مطحنة عند الطلب"), title:L3("83 mm. à la demande.", "83 mm. on demand.", "83 mm. عند الطلب."),
    text:L3("De grandes meules plates pour une mouture rapide et régulière, même en plein service.", "Large flat burrs for fast, consistent grinding, even in the middle of service.", "شفرات مسطحة كبيرة لطحن سريع ومنتظم حتى في أوقات الذروة.") }
];

/* ===== helpers ===== */
let lang = "fr";
const t = (k, vars) => String(I18N[lang][k] ?? I18N.fr[k] ?? k).replace(/\{(\w+)\}/g, (_, x) => vars && x in vars ? vars[x] : "");
const T = v => v == null ? "" : typeof v === "string" ? v : (v[lang] ?? v.fr);
const byId = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
const num = n => lang === "en" ? n.toLocaleString("en-US") : n.toLocaleString("fr-FR").replace(/[   ]/g, " ");
const money = n => `${num(n)} ${t("cur")}`;
const range = p => `${num(p.price[0])} – ${num(p.price[1])} ${t("cur")}`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const pname = p => T(p.name);
const short = p => pname(p);
const spec = (p, k) => { const s = p.specs.find(([a]) => a === k); return s ? T(s[1]) : "—"; };
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
function openLink(url){ const a = document.createElement("a"); a.href = url; a.target = "_blank"; a.rel = "noopener"; document.body.appendChild(a); a.click(); a.remove(); }

/* ===== static text ===== */
function applyStatic(){
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
  document.querySelectorAll("[data-i18n-alt]").forEach(el => el.setAttribute("alt", t(el.dataset.i18nAlt)));
  document.querySelectorAll("[data-i18n-ph]").forEach(el => el.setAttribute("placeholder", t(el.dataset.i18nPh)));
  document.querySelector('meta[name="description"]').setAttribute("content", t("metaDesc"));
  document.title = t("metaTitle");
  document.querySelectorAll("#langs [data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
}

/* ===== hero ===== */
const slidesEl = document.getElementById("slides"), dotsEl = document.getElementById("dots");
let cur = 0, timer = null;
function renderSlides(){
  slidesEl.innerHTML = SLIDES.map((s, i) => { const p = byId[s.id]; return `<div class="slide${i === cur ? " on" : ""}" role="group" aria-roledescription="image" aria-label="${esc(t("hero.of", {i:i+1, n:SLIDES.length}))}" aria-hidden="${i !== cur}">
  <img src="img/${p.hero || p.img.toLowerCase() + "-scene"}.jpg" alt="${esc(t("sh.inUse", {n:pname(p)}))}" ${i ? 'loading="lazy"' : ""}>
  <div class="copy"><div class="wrap"><span class="label">${esc(T(s.label))}</span><h2>${esc(T(s.title))}</h2><p>${esc(T(s.text))}</p><button class="btn" data-open="${s.id}">${esc(t("hero.cta", {n:short(p)}))}</button></div></div></div>`; }).join("");
  dotsEl.innerHTML = SLIDES.map((s, i) => `<button role="tab" aria-label="${esc(t("hero.img", {i:i+1}))}" aria-current="${i === cur}"></button>`).join("");
}
function go(i){
  cur = (i + SLIDES.length) % SLIDES.length;
  slidesEl.querySelectorAll(".slide").forEach((el, j) => { el.classList.toggle("on", j === cur); el.setAttribute("aria-hidden", j !== cur); });
  dotsEl.querySelectorAll("button").forEach((b, j) => b.setAttribute("aria-current", j === cur));
}
function play(){ if (reduce) return; clearInterval(timer); timer = setInterval(() => go(cur + 1), 6500); }
dotsEl.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; go([...dotsEl.children].indexOf(b)); play(); });
document.getElementById("prev").onclick = () => { go(cur - 1); play(); };
document.getElementById("next").onclick = () => { go(cur + 1); play(); };
const heroEl = document.querySelector(".hero");
heroEl.addEventListener("mouseenter", () => clearInterval(timer));
heroEl.addEventListener("mouseleave", play);

/* ===== range ===== */
const FILTERS = ["all", "machine", "g1", "g2", "grinder"];
const groupsOf = p => p.cat !== "machine" ? 0 : (p.specs.some(([k]) => k === "groups") ? 2 : 1);
const inFilter = (p, k) => k === "all" || p.cat === k || (k === "g1" && groupsOf(p) === 1) || (k === "g2" && groupsOf(p) === 2);
let filter = "all";
function renderFilters(){
  document.getElementById("filters").innerHTML = FILTERS.map(k => {
    const n = PRODUCTS.filter(p => inFilter(p, k)).length;
    return `<button aria-pressed="${filter===k}" data-f="${k}">${esc(t("f." + k))}<span class="n">${n}</span></button>`;
  }).join("");
}
/* page produit statique (pour Google et le partage) : produits/<id>.html, en/<id>.html, ar/<id>.html */
const purl = p => (lang === "fr" ? "produits/" : lang + "/") + p.id + ".html";
/* compte un événement dans GoatCounter (fiche produit ouverte, devis envoyé…) */
const track = (path, title) => { try { if (window.goatcounter && goatcounter.count) goatcounter.count({ path, title, event: true }); } catch(err){} };
function renderRange(){
  document.getElementById("range").innerHTML = PRODUCTS.filter(p => inFilter(p, filter)).map(p => `
    <div class="prod-cell${filter === "all" && p.cat === "grinder" ? " wide" : ""}"><a class="prod${filter === "all" && p.cat === "grinder" ? " wide" : ""}" href="${purl(p)}" data-open="${p.id}" aria-label="${esc(t("view", {n:pname(p)}))}">
      <div class="ph">${p.gallery ? `<img class="full" src="img/${p.gallery[0]}.jpg" alt="${esc(pname(p))}" loading="lazy">` : `<img src="img/${p.img.toLowerCase()}.jpg" alt="${esc(pname(p))}" loading="lazy">`}${p.badge ? `<span class="tag">${esc(T(p.badge))}</span>` : ""}</div>
      <div class="meta">
        <span class="type">${esc(t("type." + p.cat))} · ${esc(T(p.kicker))}</span>
        <div class="row1"><h3>${esc(short(p))}</h3><span class="price"><small>${esc(t("from"))}</small>${esc(money(p.price[0]))}</span></div>
        <span class="tagline">${esc(T(p.tagline))}</span>
      </div>
    </a>${window.FE_CART ? FE_CART.stockBadge(p.id) + FE_CART.buyButton(p.id, "prod-add") : ""}</div>`).join("");
}
document.getElementById("filters").addEventListener("click", e => { const b = e.target.closest("[data-f]"); if (!b) return; filter = b.dataset.f; renderFilters(); renderRange(); });
document.querySelectorAll("[data-filter]").forEach(a => a.addEventListener("click", () => { filter = a.dataset.filter; renderFilters(); renderRange(); closeMenu(); }));

const sheet = document.getElementById("sheet");
let lastFocus = null, openId = null;
const TILES = [
  { k:"tl.g1", img:"fe120", sub:() => t("tl.models", {n: PRODUCTS.filter(p => groupsOf(p) === 1).length}), act:{filter:"g1"} },
  { k:"tl.g2", img:"fe210", sub:() => t("tl.models", {n: PRODUCTS.filter(p => groupsOf(p) === 2).length}), act:{filter:"g2"} },
  { k:"tl.grinder", img:"fg83", sub:() => t("tl.models", {n: PRODUCTS.filter(p => p.cat === "grinder").length}), act:{filter:"grinder"} },
  { k:"tl.water", icon:"water", sub:() => t("tl.quote"), act:{msg:"tl.waterMsg"} },
  { k:"tl.tools", icon:"tools", sub:() => t("tl.quote"), act:{msg:"tl.toolsMsg"} },
  { k:"tl.install", icon:"install", act:{msg:"tl.installMsg"} },
  { k:"tl.train", icon:"train", act:{msg:"ac.trainMsg"} },
  { k:"tl.care", icon:"care", act:{msg:"tl.careMsg"} },
  { k:"tl.acad", icon:"acad", sub:() => t("tl.free"), act:{acad:true} }
];
function renderTiles(){
  document.getElementById("tiles").innerHTML = TILES.map((x, i) => `<button class="tile2" type="button" data-tile="${i}">
    <span class="pic">${x.img ? `<img class="photo" src="img/${x.img}.jpg" alt="" loading="lazy">` : `<img class="illu" src="img/tiles/${x.icon}.svg" alt="" loading="lazy">`}</span>
    <span><b>${esc(t(x.k))}</b>${x.sub ? `<small>${esc(x.sub())}</small>` : ""}</span></button>`).join("");
}
function tileGo(i){
  const a = TILES[i].act;
  if (a.filter) { filter = a.filter; renderFilters(); renderRange(); document.getElementById("gamme").scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); }
  else if (a.open) openProduct(a.open);
  else if (a.acad) openAcademy();
  else if (a.msg) quote("", t(a.msg));
}

/* ===== compare (vue séparée) ===== */
const machines = PRODUCTS.filter(p => p.cat === "machine");
const CMP_KEYS = ["boilers","dosing","pressure","temp","pump","controls","steam","water","gauges","power","weight","dims","lighting","grinderIncl","colors"];
function openCompare(keepFocus){
  if (!keepFocus) lastFocus = document.activeElement;
  openId = "__cmp";
  const L = SPEC_LABELS[lang];
  const rows = [[t("cmp.type"), p => T(p.kicker)], [L.groups, p => { const g = spec(p, "groups"); return g !== "—" ? g : spec(p, "group"); }]]
    .concat(CMP_KEYS.filter(k => machines.some(p => p.specs.some(([a]) => a === k))).map(k => [L[k], p => spec(p, k)]))
    .concat([[t("cmp.price"), p => range(p)]]);
  sheet.innerHTML = `
    <div class="sheet-bar"><div class="wrap"><span class="crumb">${esc(t("cmp.label").toLowerCase())}</span><button class="btn ghost" data-close>${esc(t("sh.close"))}</button></div></div>
    <div class="wrap cmpview">
      <div class="head"><div class="stack"><p class="label">${esc(t("cmp.label"))}</p><h2 id="pdName">${esc(t("cmp.h2"))}</h2></div><p class="lede">${esc(t("cmp.lede"))}</p></div>
      <div class="cmp-box"><table class="cmp"><thead><tr><th scope="col"></th>${machines.map(p => `<th scope="col"><button data-open="${p.id}">${esc(short(p))}</button></th>`).join("")}</tr></thead>
      <tbody>${rows.map(([l, f]) => `<tr><th scope="row">${esc(l)}</th>${machines.map(p => `<td>${esc(f(p))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
    </div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
  if (!keepFocus) { sheet.scrollTop = 0; sheet.querySelector("[data-close]").focus(); }
}

/* ===== vidéos (YouTube, chargées au clic) ===== */
const VIDEOS = [
  { id:"j5euqRt86_Y", product:"fe220",
    title: L3("FE-220 Pro : deux groupes, triple chaudière", "FE-220 Pro: two groups, triple boiler", "FE-220 Pro: مجموعتان وثلاث غلايات"),
    text: L3("Présentation de la machine 2 groupes haut de gamme.", "Overview of the premium two-group machine.", "تقديم آلة المجموعتين من الفئة الممتازة.") },
  { id:"jVFGM-UlTfQ", product:"fe205",
    title: L3("Utiliser la FE-205 Compact : démo complète", "Using the FE-205 Compact: full demo", "استعمال FE-205 Compact: عرض كامل"),
    text: L3("Réglages, extraction et vapeur, pas à pas.", "Settings, extraction and steam, step by step.", "الإعدادات والاستخلاص والبخار، خطوة بخطوة.") },
  { id:"2iGnWQPElMc", product:"fe205",
    title: L3("Entretien préventif de la FE-205 Compact", "FE-205 Compact preventive maintenance", "الصيانة الوقائية لـ FE-205 Compact"),
    text: L3("Le nettoyage régulier qui garde la machine en forme pendant des années.", "The regular cleaning that keeps the machine running for years.", "التنظيف المنتظم الذي يحافظ على الآلة لسنوات.") }
];
const playing = new Set();
const ytEmbed = id => `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&hl=${lang}" title="${esc(T(VIDEOS.find(v => v.id === id).title))}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>`;
function productVideos(p){
  const vs = VIDEOS.filter(v => v.product === p.id);
  if (!vs.length) return "";
  return `<section class="pvids" aria-label="${esc(t("vid.label"))}"><h3>${esc(t("vid.label"))}</h3>${vs.map(v => `
    <article class="vid" id="vid-${v.id}">
      <div class="frame">${playing.has(v.id) ? ytEmbed(v.id) : `<img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="" loading="lazy" data-vignette><button class="play" type="button" data-play="${v.id}" aria-label="${esc(t("vid.play", {t: T(v.title)}))}"><span></span></button>`}</div>
      <h3>${esc(T(v.title))}</h3>
      <p>${esc(T(v.text))}</p>
      <div class="row"><a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">${esc(t("vid.yt"))}</a></div>
    </article>`).join("")}<p class="note">${esc(t("vid.credit"))}</p></section>`;
}
function playVideo(id){
  playing.add(id);
  const f = document.querySelector(`#vid-${id} .frame`); if (f) f.innerHTML = ytEmbed(id);
}

/* ===== académie (contenu dans academie.js) ===== */
const ACAD = window.ACADEMY || { LEVELS: [], CHAPTERS: [], LESSONS: [] };
const LEVELS = ACAD.LEVELS, CHAPTERS = ACAD.CHAPTERS, LESSONS = ACAD.LESSONS;
let seen = new Set();
try { seen = new Set(JSON.parse(localStorage.getItem("fe-academy") || "[]")); } catch(err){}
function saveSeen(){ try { localStorage.setItem("fe-academy", JSON.stringify([...seen])); } catch(err){} }
const lessonsPlaying = new Set(), openLessons = new Set();
const nextUnseen = () => LESSONS.findIndex(l => !seen.has(l.key));
const levelLessons = li => LESSONS.filter(l => CHAPTERS[l.ch] && CHAPTERS[l.ch].level === li);
function renderAcadMini(){
  const el = document.getElementById("acadMini"); if (!el) return;
  el.innerHTML = LEVELS.map((lv, i) => `<li>${esc(t("ac.level", {i: i+1}))} · ${esc(T(lv.title))}<span>${esc(t("ac.count", {n: levelLessons(i).length}))}</span></li>`).join("");
  const n = nextUnseen(), btn = document.querySelector(".acad-band [data-academy]");
  if (btn) btn.textContent = seen.size && n >= 0 ? t("ac.resume", {i: n+1}) : t("ac.start");
}
function lessonFrame(l, i){
  if (!l.video) return l.img
    ? `<div class="frame illus"><img src="${l.img}" alt="" loading="lazy"><b>${String(i+1).padStart(2, "0")}</b></div>`
    : `<div class="frame written" aria-hidden="true"><span>${esc(t("ac.written"))}</span><b>${String(i+1).padStart(2, "0")}</b></div>`;
  return `<div class="frame">${lessonsPlaying.has(l.key)
    ? `<iframe src="https://www.youtube-nocookie.com/embed/${l.video}?autoplay=1&rel=0" title="${esc(T(l.title))}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`
    : `<img src="https://i.ytimg.com/vi/${l.video}/hqdefault.jpg" alt="" loading="lazy" data-vignette><button class="play" type="button" data-lplay="${l.key}" aria-label="${esc(t("ac.play", {i: i+1, t: T(l.title)}))}"><span></span></button>`}</div>`;
}
function lessonHTML(l, i){
  const arrow = lang === "ar" ? "←" : "→";
  return `
    <article class="lesson${seen.has(l.key) ? " done" : ""}" id="les-${l.key}">
      ${lessonFrame(l, i)}
      <div class="txt">
        <div class="meta"><span>${esc(t("ac.lesson", {i: i+1}))}</span>${l.dur ? `<span>${l.dur}</span>` : ""}${l.video ? `<span>${esc(t("ac.by", {c: l.by}))}</span>` : `<span>${esc(t("ac.written"))}</span>`}</div>
        <h4>${esc(T(l.title))}</h4>
        <p>${esc(T(l.text))}</p>
        <details class="more" data-lkey="${l.key}"${openLessons.has(l.key) ? " open" : ""}><summary>${esc(t("ac.readFull"))}</summary>
        ${l.fig ? `<figure class="lfig"><img src="${l.fig.img}" alt="${esc(l.fig.cap.map(c => T(c.name)).join(" / "))}" loading="lazy"><figcaption dir="ltr">${l.fig.cap.map(c => `<div dir="${lang === "ar" ? "rtl" : "ltr"}"><b>${esc(T(c.name))}</b><span>${esc(T(c.text))}</span></div>`).join("")}</figcaption></figure>` : ""}
        ${l.body ? `<div class="lbody">${l.body.map(p => `<p>${esc(T(p))}</p>`).join("")}</div>` : ""}
        <div class="essentiel"><span class="label">${esc(t("ac.essentiel"))}</span><ul>${l.pts.map(p => `<li>${esc(T(p))}</li>`).join("")}</ul></div>
        <div class="exo"><span class="label">${esc(t("ac.exercise"))}</span><p>${esc(T(l.ex))}</p></div>
        ${l.read && l.read.length ? `<div class="reads"><span class="label">${esc(t("ac.more"))}</span><ul>${l.read.map(r => `<li><a href="${esc(r.u)}" target="_blank" rel="noopener" lang="en" dir="ltr">${esc(r.t)}</a></li>`).join("")}</ul><small>${esc(t("ac.moreNote"))}</small></div>` : ""}
        </details>
        <div class="acts">
          <label class="seen"><input type="checkbox" data-lseen="${l.key}"${seen.has(l.key) ? " checked" : ""}> ${esc(t("ac.seen"))}</label>
          ${i < LESSONS.length - 1 ? `<button class="lnk" type="button" data-lgo="${LESSONS[i+1].key}">${esc(t("ac.next"))} ${arrow}</button>` : ""}
          ${l.video ? `<a href="https://www.youtube.com/watch?v=${l.video}" target="_blank" rel="noopener">${esc(t("vid.yt"))}</a>` : ""}
        </div>
      </div>
    </article>`;
}
function openAcademy(keepFocus, scrollTo){
  if (!keepFocus) lastFocus = document.activeElement;
  const keepScroll = keepFocus ? sheet.scrollTop : 0;
  openId = "__acad";
  const d = LESSONS.filter(l => seen.has(l.key)).length, n = LESSONS.length, nx = nextUnseen();
  const nv = LESSONS.filter(l => l.video).length;
  sheet.innerHTML = `
    <div class="sheet-bar"><div class="wrap"><span class="crumb">${esc(t("ac.label").toLowerCase())}</span><button class="btn ghost" data-close>${esc(t("sh.close"))}</button></div></div>
    <div class="wrap acad">
      <div class="acad-head">
        <div class="stack"><p class="label">${esc(t("ac.label"))}</p><h2 id="pdName">${esc(t("ac.h2"))}</h2>
          <p class="lede">${esc(t("ac.lede", {n, l: LEVELS.length, v: nv}))}</p><p class="note" style="margin:0">${esc(t("ac.lang"))}</p></div>
        <div class="acad-prog" aria-live="polite">
          <div class="row"><b>${esc(t("ac.progress", {d, n}))}</b>${d ? `<button class="link" type="button" data-lreset style="font-size:.85rem">${esc(t("ac.reset"))}</button>` : ""}</div>
          <div class="bar"><i style="width:${Math.round(d / n * 100)}%"></i></div>
          ${nx >= 0 ? `<button class="btn" type="button" data-lgo="${LESSONS[nx].key}">${esc(d ? t("ac.resume", {i: nx+1}) : t("ac.start"))}</button>` : ""}
          <ol class="lv-toc">${LEVELS.map((lv, li) => `<li><button type="button" data-lvl="${li}"><b>${esc(t("ac.level", {i: li+1}))}</b> ${esc(T(lv.title))}</button><span>${levelLessons(li).filter(l => seen.has(l.key)).length}/${levelLessons(li).length}</span></li>`).join("")}</ol>
        </div>
      </div>
      ${LEVELS.map((lv, li) => `
      <section class="lvl" id="lvl-${li}" aria-labelledby="lvh${li}">
        <div class="lvl-h"><span class="label">${esc(t("ac.level", {i: li+1}))}</span><h2 id="lvh${li}">${esc(T(lv.title))}</h2><p class="lede">${esc(T(lv.text))}</p></div>
        ${CHAPTERS.map((c, ci) => c.level !== li ? "" : `
        <section class="chap" aria-labelledby="ch${ci}">
          <div class="chap-h"><span class="n">${esc(t("ac.chap", {i: ci+1}))}</span><h3 id="ch${ci}">${esc(T(c.title))}</h3></div>
          ${LESSONS.map((l, i) => l.ch !== ci ? "" : lessonHTML(l, i)).join("")}
        </section>`).join("")}
      </section>`).join("")}
      <div class="acad-kit">
        <div class="stack"><h3>${esc(t("ac.kitH"))}</h3><p class="lede">${esc(t("ac.kitP"))}</p>
          <ul>${t("ac.kit").split("|").map(x => `<li>${esc(x)}</li>`).join("")}</ul>
          <div class="btns"><a class="btn ghost" href="#gamme" data-acad-gamme>${esc(t("ac.seeMachines"))}</a></div></div>
        <div class="stack"><h3>${esc(t("ac.trainH"))}</h3><p class="lede">${esc(t("ac.trainP"))}</p>
          <div class="btns"><button class="btn" type="button" data-train>${esc(t("ac.trainBtn"))}</button><button class="btn wa" type="button" data-wa-train>WhatsApp</button></div></div>
      </div>
    </div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
  if (keepFocus) sheet.scrollTop = keepScroll;
  else { sheet.scrollTop = 0; sheet.querySelector("[data-close]").focus(); }
  if (scrollTo) { const el = document.getElementById(scrollTo.startsWith("lvl-") ? scrollTo : "les-" + scrollTo); if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); }
}
function markSeen(id, on){ if (on) seen.add(id); else seen.delete(id); saveSeen(); renderAcadMini(); }
function playLesson(key){
  lessonsPlaying.clear(); lessonsPlaying.add(key); markSeen(key, true);
  openAcademy(true);
}

/* ===== product sheet ===== */
function openProduct(id, keepFocus){
  const p = byId[id]; if (!p) return;
  if (!keepFocus) lastFocus = document.activeElement;
  openId = id;
  if (!keepFocus) track("fiche-" + id, "Fiche " + short(p));
  const base = p.img.toLowerCase(), L = SPEC_LABELS[lang];
  sheet.innerHTML = `
    <div class="sheet-bar"><div class="wrap"><span class="crumb">${esc(t("type." + p.cat).toLowerCase())} / ${esc(short(p).toLowerCase())}</span><button class="btn ghost" data-close>${esc(t("sh.close"))}</button></div></div>
    <div class="wrap pd">
      <div class="gallery">
        <div class="main" id="gMain">${p.gallery ? `<img class="scene" src="img/${p.gallery[0]}.jpg" alt="${esc(pname(p))}">` : `<img class="cut" src="img/${base}.jpg" alt="${esc(pname(p))}">`}</div>
        <div class="thumbs">${p.gallery
          ? p.gallery.map((g, i) => `<button aria-pressed="${!i}" data-g="${g}" aria-label="${esc(t("sh.photo", {i:i+1}))}"><img src="img/${g}.jpg" alt=""></button>`).join("")
          : `<button aria-pressed="true" data-g="cut" aria-label="${esc(t("sh.photoProd"))}"><img class="cut" src="img/${base}.jpg" alt=""></button>
          <button aria-pressed="false" data-g="scene" aria-label="${esc(t("sh.photoScene"))}"><img src="img/${base}-scene.jpg" alt=""></button>`}</div>
      </div>
      <div class="pinfo">
        <span class="label">${esc(t("type." + p.cat))} · ${esc(T(p.kicker))}</span>
        <h2 id="pdName">${esc(pname(p))}</h2>
        <p class="tagline">${esc(T(p.tagline))}</p>
        <p class="desc">${esc(T(p.desc))}</p>
        <div class="pr"><small>${esc(t("sh.price"))}</small><b>${esc(range(p))}</b></div>
        ${window.FE_CART ? `<div class="pd-stock">${FE_CART.stockBadge(p.id)}</div>` : ""}<div class="ctas">${window.FE_CART ? FE_CART.buyButton(p.id) : ""}${VIDEOS.some(v => v.product === p.id) ? `<button class="btn ghost" type="button" data-video="${VIDEOS.find(v => v.product === p.id).id}">▶ ${esc(t("sh.video"))}</button>` : ""}<button class="btn ghost" data-quote="${p.id}">${esc(t("sh.quote"))}</button><button class="btn wa" data-wa="${p.id}">${esc(t("sh.wa"))}</button><a class="btn ghost" href="fiches/${lang}/${p.id}.pdf" download>${({fr:"Fiche PDF",en:"PDF sheet",ar:"البطاقة PDF"})[lang]}</a></div>
        ${productVideos(p)}
        <div style="overflow-x:auto"><table class="specs"><tbody>${p.specs.map(([k, v]) => `<tr><th scope="row">${esc(L[k] || k)}</th><td>${esc(T(v))}</td></tr>`).join("")}</tbody></table></div>
      </div>
    </div>`;
  sheet.hidden = false; document.body.style.overflow = "hidden";
  if (!keepFocus) { sheet.scrollTop = 0; sheet.querySelector("[data-close]").focus(); }
  sheet.querySelectorAll("[data-g]").forEach(b => b.addEventListener("click", () => {
    sheet.querySelectorAll("[data-g]").forEach(x => x.setAttribute("aria-pressed", x === b));
    const g = b.dataset.g, scene = g !== "cut";
    const src = p.gallery ? g : base + (scene ? "-scene" : "");
    document.getElementById("gMain").innerHTML = `<img class="${scene ? "scene" : "cut"}" src="img/${src}.jpg" alt="${esc(scene ? t("sh.inUse", {n:pname(p)}) : pname(p))}">`;
  }));
}
function closeSheet(){ sheet.hidden = true; sheet.innerHTML = ""; lessonsPlaying.clear(); playing.clear(); openId = null; document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); }
document.addEventListener("keydown", e => { if (e.key === "Escape" && !sheet.hidden) closeSheet(); });

/* ===== contact ===== */
const sel = document.getElementById("fModel");
function renderContact(){
  const v = sel.value;
  sel.innerHTML = `<option value="">${esc(t("f.advise"))}</option>` + PRODUCTS.map(p => `<option value="${p.id}">${esc(pname(p))}</option>`).join("");
  sel.value = v;
  document.getElementById("mailTxt").textContent = CONFIG.email;
  document.getElementById("telTxt").textContent = CONFIG.phone;
  document.getElementById("footMail").innerHTML = `<bdi dir="ltr">${esc(CONFIG.email)}</bdi>`;
  document.getElementById("footTel").innerHTML = `<bdi dir="ltr">${esc(CONFIG.phone)}</bdi>`;
  document.getElementById("footList").innerHTML = PRODUCTS.map(p => `<li><a href="${purl(p)}" data-open="${p.id}">${esc(short(p))}</a></li>`).join("");
}
function quote(id, msg){
  if (!sheet.hidden) closeSheet();
  sel.value = id || "";
  if (msg) document.getElementById("fMsg").value = msg;
  document.getElementById("contact").scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  setTimeout(() => document.getElementById("fName").focus({ preventScroll:true }), reduce ? 0 : 600);
}
const waText = id => { const p = byId[id]; return t("msg.waQuote", {n:pname(p), p:range(p)}); };
let via = "form";
document.querySelectorAll("form.req [data-via]").forEach(b => b.addEventListener("click", () => { via = b.dataset.via; }));
document.getElementById("req").addEventListener("submit", e => {
  e.preventDefault();
  const v = id => document.getElementById(id).value.trim();
  const fType = document.getElementById("fType");
  const model = sel.value ? pname(byId[sel.value]) : t("f.toAdvise");
  const typeTxt = fType.options[fType.selectedIndex].text;
  const sep = lang === "fr" ? " : " : ": ";
  const body = `${t("msg.hello")}\n${t("msg.quote")}\n\n${t("f.model")}${sep}${model}\n${t("f.name")}${sep}${v("fName")}\n${t("f.phone")}${sep}${v("fPhone")}${v("fEmail") ? `\n${t("f.email")}${sep}${v("fEmail")}` : ""}\n${t("f.type")}${sep}${typeTxt}\n${t("f.city")}${sep}${v("fCity")}\n\n${v("fMsg")}`;
  /* 1. ouvre WhatsApp ou la messagerie du client */
  if (via === "wa") openLink(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(body)}`);
  track(via === "wa" ? "devis-whatsapp" : "devis-formulaire", "Demande de devis (" + (via === "wa" ? "WhatsApp" : "formulaire") + ")");
  /* 2. affiche la confirmation à la place du formulaire */
  sent = { state: "wait", via, name: v("fName"), phone: v("fPhone"), city: v("fCity"), modelId: sel.value };
  showSent();
  /* 3. vous envoie automatiquement la demande par e-mail (WhatsApp ou e-mail) */
  if (v("fHoney")) { sent.state = "ok"; renderSent(); return; }
  const data = {
    _subject: `Nouvelle demande de devis — ${model} — ${v("fName")} (${v("fCity")})`,
    _template: "table", _captcha: "false",
    "Modèle": model, "Nom": v("fName"), "Téléphone": v("fPhone"), "E-mail": v("fEmail") || "—",
    "Établissement": typeTxt, "Ville": v("fCity"), "Projet": v("fMsg") || "—", "Envoyé via": via === "wa" ? "WhatsApp" : "Formulaire du site", "Langue du site": lang.toUpperCase()
  };
  if (v("fEmail")) data._replyto = v("fEmail");
  fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(data) })
    .then(r => r.ok ? r.json() : Promise.reject(r.status))
    .then(res => { sent.state = String(res.success) === "true" ? "ok" : "fail"; renderSent(); })
    .catch(() => { sent.state = "fail"; renderSent(); });
});
let sent = null;
const reqForm = document.getElementById("req"), sentEl = document.getElementById("sent");
function showSent(){
  reqForm.hidden = true; sentEl.hidden = false; renderSent();
  sentEl.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  setTimeout(() => { const h = sentEl.querySelector("h3"); if (h) h.focus({ preventScroll: true }); }, reduce ? 0 : 400);
}
function renderSent(){
  if (!sent || sentEl.hidden) return;
  const model = sent.modelId ? pname(byId[sent.modelId]) : t("f.advise");
  const ico = sent.state === "ok" ? `<span class="ico" aria-hidden="true">✓</span>` : sent.state === "wait" ? `<span class="ico wait" aria-hidden="true">…</span>` : `<span class="ico warn" aria-hidden="true">!</span>`;
  const iso = x => "\u2068" + x + "\u2069", ltr = x => "\u2066" + x + "\u2069";
  const wa = sent.via === "wa";
  const main = sent.state === "ok" ? t("done.ok", {n: iso(sent.name), p: ltr(sent.phone)}) : sent.state === "wait" ? t("done.wait") : t(wa ? "done.fail" : "done.failForm", {n: iso(sent.name), w: ltr(CONFIG.phone)});
  sentEl.innerHTML = `${ico}
    <h3 tabindex="-1">${esc(sent.state === "wait" ? t("done.wait") : sent.state === "ok" ? t("done.title") : t(wa ? "done.titleFail" : "done.titleFailForm"))}</h3>
    ${sent.state === "wait" ? "" : `<p class="main">${esc(main)}</p>`}
    ${sent.state === "fail" && !wa ? "" : `<p>${esc(wa ? t("done.wa") : t("done.form", {w: ltr(CONFIG.phone)}))}</p>`}
    <dl><dt>${esc(t("f.model"))}</dt><dd>${esc(model)}</dd><dt>${esc(t("f.name"))}</dt><dd>${esc(sent.name)}</dd><dt>${esc(t("f.phone"))}</dt><dd><bdi dir="ltr">${esc(sent.phone)}</bdi></dd><dt>${esc(t("f.city"))}</dt><dd>${esc(sent.city)}</dd></dl>
    ${sent.state === "fail" && !wa ? `<div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" type="button" data-retry>${esc(t("done.retry"))}</button><a class="btn wa" href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener">WhatsApp</a></div>` : `<button class="btn ghost" type="button" data-again>${esc(t("done.again"))}</button>`}`;
}
function retryForm(){ sentEl.hidden = true; sentEl.innerHTML = ""; sent = null; reqForm.hidden = false; reqForm.querySelector("[data-via=form]").focus(); }
function resetForm(){
  sent = null; reqForm.reset(); sentEl.hidden = true; sentEl.innerHTML = ""; reqForm.hidden = false;
  document.getElementById("fName").focus({ preventScroll: false });
}
document.getElementById("mapLoad")?.addEventListener("click", () => {
  const f = document.createElement("iframe");
  f.src = "https://maps.google.com/maps?q=R%C3%A9sidence%20Nablus%2C%20Manouba%2C%20Tunisie&z=16&output=embed&hl=" + (lang === "ar" ? "ar" : lang);
  f.title = t("ct.mapTitle"); f.loading = "lazy"; f.referrerPolicy = "no-referrer-when-downgrade";
  const box = document.getElementById("mapBox"); box.replaceChildren(f);
});
document.querySelectorAll("[data-copy]").forEach(b => b.addEventListener("click", () => {
  const txt = b.dataset.copy === "mail" ? CONFIG.email : CONFIG.phone;
  const done = () => toast(t("toast.copied", {t:txt}));
  try { navigator.clipboard.writeText(txt).then(done, () => { selectText(b.previousElementSibling); }); } catch(err){ selectText(b.previousElementSibling); }
}));
function selectText(el){ const r = document.createRange(); r.selectNodeContents(el); const s = getSelection(); s.removeAllRanges(); s.addRange(r); toast(t("toast.select")); }

/* ===== global clicks ===== */
document.addEventListener("click", e => {
  const o = e.target.closest("[data-open]"); if (o){ e.preventDefault(); openProduct(o.dataset.open); return; }
  if (e.target.closest("[data-close]")) { closeSheet(); return; }
  const tl = e.target.closest("[data-tile]"); if (tl) { tileGo(+tl.dataset.tile); return; }
  const ts = e.target.closest("[data-tscroll]"); if (ts) { const r = document.getElementById("tiles"); const dir = (document.documentElement.dir === "rtl" ? -1 : 1) * +ts.dataset.tscroll; r.scrollBy({ left: dir * r.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" }); return; }
  if (e.target.closest("[data-compare]")) { e.preventDefault(); closeMenu(); openCompare(); return; }
  if (e.target.closest("[data-academy]")) { e.preventDefault(); closeMenu(); const nx = nextUnseen(); openAcademy(false); if (seen.size && nx >= 0) { const el = document.getElementById("les-" + LESSONS[nx].key); if (el) el.scrollIntoView({ block: "start" }); } return; }
  const lp = e.target.closest("[data-lplay]"); if (lp) { playLesson(lp.dataset.lplay); return; }
  const lv = e.target.closest("[data-lvl]"); if (lv) { const el = document.getElementById("lvl-" + lv.dataset.lvl); if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); return; }
  const lg = e.target.closest("[data-lgo]"); if (lg) { lessonsPlaying.clear(); openLessons.add(lg.dataset.lgo); openAcademy(true, lg.dataset.lgo); return; }
  if (e.target.closest("[data-lreset]")) { seen.clear(); lessonsPlaying.clear(); saveSeen(); renderAcadMini(); openAcademy(true); return; }
  if (e.target.closest("[data-acad-gamme]")) { e.preventDefault(); closeSheet(); filter = "machine"; renderFilters(); renderRange(); document.getElementById("gamme").scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); return; }
  if (e.target.closest("[data-train]")) { quote("", t("ac.trainMsg")); return; }
  if (e.target.closest("[data-wa-train]")) { openLink(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t("ac.trainMsg"))}`); return; }
  const pl = e.target.closest("[data-play]"); if (pl) { playVideo(pl.dataset.play); return; }
  const vd = e.target.closest("[data-video]"); if (vd) { const id = vd.dataset.video, el = document.getElementById("vid-" + id); if (el) { el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }); playVideo(id); } return; }
  if (e.target.closest("[data-again]")) { resetForm(); return; }
  if (e.target.closest("[data-retry]")) { retryForm(); return; }
  if (e.target.closest("#waFloat")) { e.preventDefault(); openLink(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t("wa.floatMsg"))}`); return; }
  const q = e.target.closest("[data-quote]"); if (q){ quote(q.dataset.quote); return; }
  const w = e.target.closest("[data-wa]"); if (w){ openLink(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(waText(w.dataset.wa))}`); }
});

/* ===== menu ===== */
function closeMenu(){}

document.addEventListener("change", e => { const c = e.target.closest("[data-lseen]"); if (!c) return; markSeen(c.dataset.lseen, c.checked); const art = document.getElementById("les-" + c.dataset.lseen); if (art) art.classList.toggle("done", c.checked); const d = LESSONS.filter(l => seen.has(l.key)).length; const b = sheet.querySelector(".acad-prog b"); if (b) b.textContent = t("ac.progress", {d, n: LESSONS.length}); const bar = sheet.querySelector(".acad-prog .bar i"); if (bar) bar.style.width = Math.round(d / LESSONS.length * 100) + "%"; });
document.addEventListener("toggle", e => { const d = e.target; if (d.matches && d.matches("details.more[data-lkey]")) { if (d.open) openLessons.add(d.dataset.lkey); else openLessons.delete(d.dataset.lkey); } }, true);
let tt; function toast(m){ const el = document.getElementById("toast"); el.textContent = m; el.hidden = false; clearTimeout(tt); tt = setTimeout(() => el.hidden = true, Math.max(2600, m.length * 55)); }

/* ===== language switch ===== */
function setLang(l, save){
  lang = LANGS.includes(l) ? l : "fr";
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  if (save) {
    try { localStorage.setItem("fe-lang", lang); } catch(err){}
    const params = new URLSearchParams(location.search);
    if (lang === "fr") params.delete("lang"); else params.set("lang", lang);
    const q = params.toString();
    try { history.replaceState(null, "", location.pathname + (q ? "?" + q : "") + location.hash); } catch(err){}
  }
  applyStatic(); if (window.FE_TOOLS) FE_TOOLS.render(); if (window.FE_CART) FE_CART.render(); renderSlides(); renderFilters(); renderRange(); renderTiles(); renderAcadMini(); renderContact(); renderSent();
  if (openId === "__cmp") openCompare(true); else if (openId === "__acad") openAcademy(true); else if (openId) openProduct(openId, true);
  if (window.FE_PARTNERS) FE_PARTNERS.render();
  if (window.FE_REF_UI) FE_REF_UI.render();
}
document.getElementById("langs").addEventListener("click", e => { const b = e.target.closest("[data-lang]"); if (b && b.dataset.lang !== lang) setLang(b.dataset.lang, true); });

/* Français par défaut ; ?lang=en|ar ou le dernier choix du visiteur prennent le relais */
let initial = new URLSearchParams(location.search).get("lang");
if (!LANGS.includes(initial)) { try { initial = localStorage.getItem("fe-lang"); } catch(err){ initial = null; } }
setLang(LANGS.includes(initial) ? initial : "fr", false);
play();
const dv = new URLSearchParams(location.search).get("devis"); if (byId[dv]) sel.value = dv;
if (location.hash === "#comparer") openCompare();
if (location.hash === "#apprendre") openAcademy();
