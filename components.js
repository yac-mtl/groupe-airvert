function injectSharedComponents(activePage) {
  const nav = `
  <nav>
    <a href="index.html" class="nav-logo">
      <div class="logo-icon">💨</div>
      <div class="logo-text">Groupe <span>AirVert</span></div>
    </a>
    <ul class="nav-links">
      <li><a href="a-propos.html" data-i18n="nav.about" ${activePage==='about'?'class="active"':''}>À propos</a></li>
      <li class="has-dropdown"><a href="produits.html" data-i18n="nav.products" ${activePage==='products'?'class="active"':''}>Produits</a>
        <div class="dropdown">
          <a href="produits.html#thermopompes-murales" data-i18n="nav.wallhp">Thermopompes murales</a>
          <a href="produits.html#thermopompes-centrales" data-i18n="nav.centralhp">Thermopompes centrales</a>
          <a href="produits.html#climatiseurs" data-i18n="nav.ac">Climatiseurs</a>
          <a href="produits.html#fournaises" data-i18n="nav.furnaces">Fournaises</a>
          <a href="produits.html#chauffe-eau" data-i18n="nav.waterheater">Chauffe-eau</a>
          <a href="produits.html#chaudieres" data-i18n="nav.boiler">Chaudières électriques</a>
        </div>
      </li>
      <li class="has-dropdown"><a href="services.html" data-i18n="nav.services" ${activePage==='services'?'class="active"':''}>Services</a>
        <div class="dropdown">
          <a href="services.html#installation" data-i18n="nav.installation">Installation</a>
          <a href="services.html#reparation" data-i18n="nav.repair">Réparation & Entretien</a>
          <a href="services.html#remplacement" data-i18n="nav.replacement">Remplacement</a>
          <a href="services.html#inspection" data-i18n="nav.inspection">Inspection & Évaluation</a>
        </div>
      </li>
      <li><a href="realisations.html" data-i18n="nav.realisations" ${activePage==='realisations'?'class="active"':''}>Réalisations</a></li>
      <li><a href="subvention.html" data-i18n="nav.subvention" ${activePage==='subvention'?'class="active"':''}>Subvention</a></li>
      <li><a href="contact.html" data-i18n="nav.contact" ${activePage==='contact'?'class="active"':''}>Contact</a></li>
      <li><a href="soumission.html" class="nav-cta" data-i18n="nav.cta">Soumission gratuite →</a></li>
    </ul>
    <div style="display:flex;align-items:center;gap:12px;">
      <button class="lang-toggle" onclick="I18N.toggle()">
        <span class="lang-active">FR</span><span class="lang-sep">/</span><span class="lang-other">EN</span>
      </button>
      <div class="hamburger"><span></span><span></span><span></span></div>
    </div>
  </nav>
  <div class="mobile-menu">
    <a href="a-propos.html" data-i18n="nav.about">À propos</a>
    <a href="produits.html" data-i18n="nav.products">Produits</a>
    <a href="services.html" data-i18n="nav.services">Services</a>
    <a href="realisations.html" data-i18n="nav.realisations">Réalisations</a>
    <a href="subvention.html" data-i18n="nav.subvention">Subvention</a>
    <a href="contact.html" data-i18n="nav.contact">Contact</a>
    <button class="lang-toggle" onclick="I18N.toggle()" style="margin-top:0.5rem;"><span class="lang-active">FR</span><span class="lang-sep">/</span><span class="lang-other">EN</span></button>
    <a href="soumission.html" class="btn-primary" style="margin-top:1rem;" data-i18n="nav.cta">Soumission gratuite</a>
  </div>`;

  const footer = `
  <footer>
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="index.html" class="nav-logo" style="margin-bottom:1rem;display:inline-flex;">
          <div class="logo-icon">💨</div>
          <div class="logo-text">Groupe <span>AirVert</span></div>
        </a>
        <p class="footer-desc" data-i18n="footer.desc">Spécialistes en chauffage, climatisation et thermopompes au Québec.</p>
        <div class="social-links">
          <a href="#" class="social-link">📘</a><a href="#" class="social-link">📸</a><a href="#" class="social-link">💼</a>
        </div>
      </div>
      <div class="footer-col"><h4 data-i18n="footer.products">Produits</h4><ul>
        <li><a href="produits.html#thermopompes-murales" data-i18n="nav.wallhp">Thermopompes murales</a></li>
        <li><a href="produits.html#thermopompes-centrales" data-i18n="nav.centralhp">Thermopompes centrales</a></li>
        <li><a href="produits.html#climatiseurs" data-i18n="nav.ac">Climatiseurs</a></li>
        <li><a href="produits.html#fournaises" data-i18n="nav.furnaces">Fournaises</a></li>
        <li><a href="produits.html#chauffe-eau" data-i18n="nav.waterheater">Chauffe-eau</a></li>
        <li><a href="produits.html#chaudieres" data-i18n="nav.boiler">Chaudières</a></li>
      </ul></div>
      <div class="footer-col"><h4 data-i18n="footer.services">Services</h4><ul>
        <li><a href="services.html#installation" data-i18n="nav.installation">Installation</a></li>
        <li><a href="services.html#reparation" data-i18n="nav.repair">Réparation</a></li>
        <li><a href="services.html#remplacement" data-i18n="nav.replacement">Remplacement</a></li>
        <li><a href="services.html#inspection" data-i18n="nav.inspection">Inspection</a></li>
        <li><a href="subvention.html" data-i18n="nav.subvention">Subvention</a></li>
      </ul></div>
      <div class="footer-col"><h4 data-i18n="nav.contact">Contact</h4><ul>
        <li><a href="tel:18444242833">1.514.444.7483</a></li>
        <li><a href="soumission.html" data-i18n="nav.cta">Soumission</a></li>
        <li><span data-i18n="footer.address1">Sainte-Thérèse, QC</span></li>
      </ul></div>
    </div>
    <div class="footer-bottom">
      <span data-i18n="footer.rights">© 2026 Groupe AirVert. Tous droits réservés.</span>
      <div class="footer-rbq">
        <span class="rbq-badge">RBQ 5798-0880-01</span>
        <a href="#" style="color:var(--muted);font-size:0.8rem;" data-i18n="footer.privacy">Politique de confidentialité</a>
      </div>
    </div>
  </footer>`;

  document.body.insertAdjacentHTML('afterbegin', '<div class="cursor"></div><div class="cursor-ring"></div>' + nav);
  document.body.insertAdjacentHTML('afterend', footer);



}
