// MamJ Ras Soul

// Le formulaire envoie la demande sur WhatsApp.
// Pour la recevoir par e-mail à la place, indiquer l'adresse ici.
var EMAIL = '';
var WHATSAPP = '221775724763';

// Discographie (pour ajouter un disque, copier un bloc)
var DISCS = [
  {
    id: 'mama-africa', title: 'Mama Africa', kind: 'Single', year: '2026',
    cover: 'assets/img/covers/mama-africa.jpg', note: 'avec Serge Tonnar',
    text: "Le premier titre né de la rencontre avec l'artiste luxembourgeois Serge Tonnar, en 2024. Sorti le 9 mai 2026 dans le cadre du projet Transport en commun, entre le Luxembourg et le Sénégal.",
    facts: ['Sortie le 9 mai 2026', 'Projet Transport en commun']
  },
  {
    id: 'reggae-en-commun', title: 'Reggae en commun', kind: 'Compilation', year: '2026',
    cover: 'assets/img/covers/reggae-en-commun.jpg', note: 'projet collectif',
    text: "Une compilation qui prolonge Transport en commun : le reggae comme langue partagée entre l'Afrique et l'Europe.",
    facts: ['Sortie en 2026']
  },
  {
    id: 'mensonge', title: 'Mensonge', kind: 'Album', year: '2024',
    cover: 'assets/img/covers/mensonge.jpg', note: "l'album de l'évolution",
    text: "Annoncé par deux singles : M. le Président (2022), que certaines télévisions ont refusé de diffuser, et Mam'a Rôog (2023), un appel au pardon chanté en sérère et diffusé sur RFI. Sorti au Sénégal en avril 2024 avec une caravane contre les déchets plastiques et une écoute à Nianing, puis à l'international le 1er décembre.",
    facts: ["Singles : M. le Président, Mam'a Rôog", 'Masterisé en Belgique', 'Sortie internationale le 1er décembre 2024']
  },
  {
    id: 'na-sett', title: 'Na Sëtt', kind: 'Compilation', year: '2020',
    cover: 'assets/img/covers/na-sett.jpg', note: 'titre « Climate Justice »',
    text: "Produite par Enda Énergie avec l'Entente intercommunale de la Petite Côte et l'Union européenne, sur la gestion des déchets. MamJ Ras Soul y chante Climate Justice.",
    facts: ['Sortie le 14 septembre 2020']
  },
  {
    id: 'lettre-du-continent', title: 'La Lettre du Continent', kind: 'Album', year: '2017',
    cover: 'assets/img/covers/lettre-du-continent.jpg', note: 'enregistré à Bamako',
    text: "Enregistré au studio Humble Ark de Manjul avec des musiciens maliens : tama, djembé, n'goni, kora, flûte, balafon, soukou, bolon. Un EPK a été tourné avec Tiken Jah Fakoly. Nommé aux Victoires du Reggae en janvier 2018.",
    facts: ['11 titres et 2 dubs', 'Mastering : Niels Hendrix, FONS Records (Belgique)', 'Sortie le 25 mars 2017']
  },
  {
    id: 'axirou-zaman', title: 'Axirou Zaman', kind: 'Album', year: '2012',
    cover: 'assets/img/covers/axirou-zaman.jpg', note: 'la fin des temps',
    text: 'Le premier album solo, après le single Mbandouwar et le clip Sauver.',
    facts: ['Sortie en 2012']
  },
  {
    id: 'ndongo-yii', title: 'Ndongo Yii', kind: 'Album', year: '2004',
    cover: 'assets/img/covers/ndongo-yii.jpg', note: 'le groupe des débuts',
    text: "L'album du groupe fondé en 1996 avec deux amis. Il les emmène en tournée européenne en 2007 et leur ouvre la porte du label Musicsolution.",
    facts: ['Tournée 2007 : Cannes, Marseille, Nice, Paris, Lyon, Stockholm']
  }
];

function $(sel, root) { return (root || document).querySelector(sel); }
function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

$('.year').textContent = new Date().getFullYear();


// Menu mobile
var menuBtn = $('.menu-btn');
var nav = $('#nav');

function setMenu(open) {
  nav.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
}
menuBtn.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });


// Lien du menu correspondant à la section affichée
var navLinks = $$('#nav a');
if ('IntersectionObserver' in window) {
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      navLinks.forEach(function (a) {
        a.classList.toggle('current', a.getAttribute('href') === '#' + entry.target.id);
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  navLinks.forEach(function (a) {
    var target = $(a.getAttribute('href'));
    if (target) spy.observe(target);
  });
}


// Pochettes
$('#disc-grid').innerHTML = DISCS.map(function (d) {
  return '<button class="disc" type="button" data-release="' + d.id + '">' +
    '<span class="disc-cover"><img src="' + d.cover + '" alt="Pochette de ' + d.title + '" loading="lazy"></span>' +
    '<span class="disc-meta">' + d.kind + ' · ' + d.year + '</span>' +
    '<span class="disc-title">' + d.title + '</span>' +
    '<span class="disc-note">' + d.note + '</span>' +
    '</button>';
}).join('');


// Fiche d'un disque
var modal = $('#modal');
var lastFocus = null;

function openDisc(id) {
  var d = DISCS.filter(function (x) { return x.id === id; })[0];
  if (!d) return;
  lastFocus = document.activeElement;
  $('img', modal).src = d.cover;
  $('img', modal).alt = 'Pochette de ' + d.title;
  $('.modal-meta', modal).textContent = d.kind + ' · ' + d.year;
  $('h3', modal).textContent = d.title;
  $('.modal-desc', modal).textContent = d.text;
  $('ul', modal).innerHTML = d.facts.map(function (f) { return '<li>' + f + '</li>'; }).join('');
  modal.hidden = false;
  document.body.classList.add('locked');
  $('.modal-close', modal).focus();
}

function closeDisc() {
  modal.hidden = true;
  document.body.classList.remove('locked');
  if (lastFocus) lastFocus.focus();
}

document.addEventListener('click', function (e) {
  var trigger = e.target.closest('[data-release]');
  if (!trigger) return;
  e.preventDefault();
  openDisc(trigger.getAttribute('data-release'));
});
$('.modal-close').addEventListener('click', closeDisc);
modal.addEventListener('click', function (e) { if (e.target === modal) closeDisc(); });


// Visionneuse (presse et photos)
var viewer = $('.viewer');
var items = [];
var index = 0;

function show(i) {
  index = (i + items.length) % items.length;
  var a = items[index];
  $('img', viewer).src = a.href;
  $('img', viewer).alt = $('img', a).alt;
  $('p', viewer).textContent = $('span', a).textContent;
  $('.viewer-dl', viewer).href = a.href;
}

function closeViewer() {
  viewer.hidden = true;
  document.body.classList.remove('locked');
  if (lastFocus) lastFocus.focus();
}

$$('[data-gallery]').forEach(function (group) {
  var links = $$('a', group);
  links.forEach(function (a, i) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      lastFocus = a;
      items = links;
      show(i);
      viewer.hidden = false;
      document.body.classList.add('locked');
      $('.viewer-close').focus();
    });
  });
});

$('.viewer-close').addEventListener('click', closeViewer);
$$('[data-step]', viewer).forEach(function (b) {
  b.addEventListener('click', function () { show(index + Number(b.getAttribute('data-step'))); });
});
viewer.addEventListener('click', function (e) { if (e.target === viewer) closeViewer(); });

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    if (!modal.hidden) closeDisc();
    if (!viewer.hidden) closeViewer();
    if (nav.classList.contains('open')) setMenu(false);
  }
  if (!viewer.hidden && e.key === 'ArrowRight') show(index + 1);
  if (!viewer.hidden && e.key === 'ArrowLeft') show(index - 1);
});


// Formulaire de booking
var form = $('#form');
var msg = $('.form-msg', form);

if (EMAIL) $('button', form).textContent = 'Envoyer';

form.addEventListener('submit', function (e) {
  e.preventDefault();
  var f = form.elements;
  var d = {
    name: f.name.value.trim(),
    email: f.email.value.trim(),
    type: f.type.value,
    date: f.date.value,
    message: f.message.value.trim()
  };

  var missing = [];
  if (!d.name) missing.push([f.name, 'votre nom']);
  if (!/^\S+@\S+\.\S+$/.test(d.email)) missing.push([f.email, 'un e-mail valide']);
  if (!d.type) missing.push([f.type, 'le type de demande']);
  if (d.message.length < 5) missing.push([f.message, 'un message']);

  $$('.bad', form).forEach(function (el) { el.classList.remove('bad'); });
  msg.className = 'form-msg';

  if (missing.length) {
    missing.forEach(function (m) { m[0].classList.add('bad'); });
    msg.textContent = 'Merci d’indiquer ' + missing.map(function (m) { return m[1]; }).join(', ') + '.';
    missing[0][0].focus();
    return;
  }

  var when = d.date ? '\nDate souhaitée : ' + new Date(d.date).toLocaleDateString('fr-FR') : '';
  var text = 'Bonjour MamJ,\n\n' + d.message + '\n\n' + d.name + ' (' + d.email + ')\nDemande : ' + d.type + when;

  if (EMAIL) {
    location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Booking : ' + d.type) + '&body=' + encodeURIComponent(text);
    msg.textContent = 'Votre messagerie s’ouvre avec le message prêt à partir.';
  } else {
    window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    msg.textContent = 'WhatsApp s’ouvre avec votre message. Il reste à appuyer sur envoyer.';
  }
  msg.classList.add('ok');
});

form.addEventListener('input', function (e) { e.target.classList.remove('bad'); });
