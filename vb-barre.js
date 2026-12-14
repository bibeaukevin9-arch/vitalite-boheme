/* Vitalité Bohème · la barre du haut, écrite une seule fois (ménage du 14 déc. 2026).
   Avant, chacune des huit pages avait sa propre copie. Chaque page met maintenant, à l'endroit exact
   où était sa barre :  <script src="vb-barre.js?v=…" data-page="…"></script>
   Le script écrit la barre à sa place pendant la lecture de la page, puis s'efface : la page reçoit
   exactement la même barre qu'avant, au même endroit, avant tout le reste (aucun clignotement).
   data-page garde les petites différences qui existaient déjà d'une page à l'autre :
     404         liens qui partent de la racine (la page s'affiche à n'importe quelle adresse), langue cachée
     application sans le mot « Massothérapie » sous le nom
     boutique    en français seulement, le panier à la place du bouton FR | EN
     index       « Services » descend dans la même page
     revalider   la langue passe par changerLangue()
   Après un changement ici, monter le ?v= dans les huit pages. */
(function () {
  var s = document.currentScript, p = (s && s.getAttribute('data-page')) || '';
  var r = p === '404' ? '/' : '';
  var bi = function (fr, en) { return p === 'boutique' ? fr : '<span data-fr>' + fr + '</span><span data-en>' + en + '</span>'; };
  var cache = p === '404' ? ' hidden' : '';
  var langue = p === 'revalider' ? 'changerLangue()' : 'toggleLang()';
  var h = '<nav class="vb-barre" aria-label="Menu principal">\n'
    + '  <a class="vb-marque" href="' + r + 'index.html">Vitalité <i>Bohème</i>'
    + (p === 'application' ? '' : '<span class="vb-metier"><span data-fr>Massothérapie</span><span data-en>Massage therapy</span></span>') + '</a>\n'
    + '  <ul class="vb-liens" id="nav-menu">\n'
    + '    <li><a href="' + (p === 'index' ? '' : r + 'index.html') + '#services">' + bi('Services', 'Services') + '</a></li>\n'
    + '    <li><a href="' + r + 'fiche.html">' + bi('Questionnaire', 'Intake form') + '</a></li>\n'
    + '    <li><a href="' + r + 'application.html">' + bi('L’application', 'The app') + '</a></li>\n'
    + '    <li><a href="' + r + 'boutique.html">' + bi('Boutique', 'Shop') + '</a></li>\n'
    + (p === 'boutique' ? '' : '    <li class="vb-lang-mobile"' + cache + '><button type="button" onclick="' + langue + '"><span data-fr>English</span><span data-en>Français</span></button></li>\n')
    + '  </ul>\n'
    + '  <a class="vb-tampon vb-rond" href="' + r + 'boutique.html" aria-label="La boutique, 15 % de rabais avec le code VB15"><svg viewBox="0 0 200 200" aria-hidden="true"><defs><filter id="vb-encre" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="2" seed="9" result="b"/><feDisplacementMap in="SourceGraphic" in2="b" scale="3" result="d"/><feTurbulence type="fractalNoise" baseFrequency="2.2" numOctaves="1" seed="2" result="t"/><feColorMatrix in="t" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.55 1.3" result="m"/><feComposite in="d" in2="m" operator="in"/></filter><path id="vb-anneau" d="M100,100 m-70,0 a70,70 0 1,1 140,0 a70,70 0 1,1 -140,0"/></defs><g filter="url(#vb-encre)" fill="none" stroke="#e3c77a"><circle cx="100" cy="100" r="92" stroke-width="4"/><circle cx="100" cy="100" r="83" stroke-width="1.3"/><circle cx="100" cy="100" r="56" stroke-width="1.8"/></g><g filter="url(#vb-encre)"><text style="font-family:Jost,sans-serif;font-size:11.5px;letter-spacing:3.2px;font-weight:600" fill="#e3c77a"><textPath href="#vb-anneau">BOUTIQUE · CODE VB15 · BOUTIQUE · CODE VB15 ·</textPath></text><text x="100" y="112" text-anchor="middle" style="font-family:\'Cormorant Garamond\',serif;font-size:52px;font-weight:700" fill="#e3c77a">15 %</text></g></svg></a>\n'
    + (p === 'boutique'
      ? '  <button class="btn-panier" id="ouvrir-panier" aria-label="Ouvrir le panier"><svg class="ic"><use href="#i-sac"/></svg><span class="pastille-n" id="compte">0</span></button>\n'
        + '  <button class="vb-burger" id="hamburger-btn" aria-label="Menu" aria-controls="nav-menu" aria-expanded="false"><span></span><span></span><span></span></button>\n'
      : '  <button class="vb-lang"' + cache + ' id="lang-btn" type="button" onclick="' + langue + '" aria-label="Langue / Language">\n'
        + (p === 'revalider'
          ? '    <span id="l-fr" class="actif">FR</span><span class="sep">|</span><span id="l-en">EN</span>\n'
          : '    <span class="lbl actif" id="lbl-fr">FR</span><span class="sep">|</span><span class="lbl" id="lbl-en">EN</span>\n')
        + '  </button>\n'
        + '  <button class="vb-burger" id="hamburger-btn" type="button" aria-label="Menu" aria-controls="nav-menu" aria-expanded="false"><span></span><span></span><span></span></button>\n')
    + '  <a class="vb-resa" href="' + r + 'reserver.html">' + (p === 'boutique' ? 'Réserver' : bi('Réserver', 'Book')) + ' <span class="vb-fleche">→</span></a>\n'
    + '</nav>';
  if (!s) { document.write(h); return; }
  s.insertAdjacentHTML('beforebegin', h);
  s.parentNode.removeChild(s);
})();
