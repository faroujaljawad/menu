import { useEffect, useMemo, useState } from 'react';
import { categories, initialMenuItems, formatPrice } from '../data/menuData.js';

const copy = {
  ar: {
    callUs: 'اتصل بنا', hero: 'طعم على أصوله، من الفروج إلى السندويشات.', menu: 'قائمة الطعام',
    categories: 'أقسام المنيو', item: 'أصناف', currency: 'ل.ل', footer: 'فروج الجواد'
  },
  en: {
    callUs: 'Call us', hero: 'Authentic flavor, from charcoal chicken to sandwiches.', menu: 'Our Menu',
    categories: 'Menu categories', item: 'items', currency: 'LL', footer: 'Al-Jawad Chicken'
  }
};

function Header({ theme, onToggleTheme, language, onToggleLanguage, t }) {
  return (
    <header className="site-header">
      <button className="language-toggle" type="button" onClick={onToggleLanguage} aria-label="Change language">
        {language === 'ar' ? 'EN' : 'عربي'}
      </button>
      <button id="themeToggle" className="theme-toggle" aria-label="Toggle theme" onClick={onToggleTheme}>
        <span>{theme === 'dark' ? '☀️' : '🌙'}</span>
      </button>
      <a className="brand" href="#/" aria-label="Al-Jawad Chicken">
        <img src={`${import.meta.env.BASE_URL}assets/logo.jpg`} alt="فروج الجواد - Al-Jawad Chicken" />
        <div className="brand-copy"><strong>فروج الجواد</strong><span>Al-Jawad Chicken</span></div>
      </a>
      <a className="phone-button" href="tel:+96179369988" aria-label={t.callUs}><span>☎</span><span className="phone-text">79 369 988</span></a>
    </header>
  );
}

function HeroSection({ t }) {
  return (
    <section className="hero" aria-label="Al-Jawad Chicken">
      <div className="hero-overlay" />
      <div className="hero-content">
        <p>{t.hero}</p>
        <a className="hero-cta" href="#menu" onClick={event => { event.preventDefault(); document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' }); }}>{t.menu}<span>↓</span></a>
      </div>
    </section>
  );
}

function CategoryNavigation({ activeCategory, onSelect, language, t }) {
  return <nav className="category-nav" aria-label={t.categories} id="categoryNav">
    {categories.map(category => <button key={category.id} className={`category-tab ${activeCategory === category.id ? 'active' : ''}`} data-category={category.id} type="button" onClick={() => onSelect(category.id)}>{language === 'ar' ? category.name : category.nameEn}</button>)}
  </nav>;
}

function MenuItemCard({ item, language, t }) {
  const imageUrl = item.image ? `${import.meta.env.BASE_URL}${item.image.replace(/^\//, '')}` : null;
  const name = language === 'ar' ? item.name : (item.nameEn || item.name);
  const description = language === 'ar' ? item.description : (item.descriptionEn || item.description);
  return <article className="item-card">
    {imageUrl ? <img src={imageUrl} alt={name} loading="lazy" /> : <div className="item-image" aria-hidden="true" />}
    <div className="item-info"><div><h3 className="item-name">{name}</h3>{description && <p className="item-description">{description}</p>}</div>
      <div className="price"><span>{formatPrice(item.price)}</span><small>{t.currency}</small></div>
    </div>
  </article>;
}

function MenuSection({ category, items, language, t }) {
  return <section className="menu-category" id={category.id}>
    <div className="category-heading"><h2>{language === 'ar' ? category.name : category.nameEn}</h2><span className="category-count">{items.length} {t.item}</span></div>
    <div className="item-grid">{items.map((item, index) => <MenuItemCard key={`${item.id}-${index}`} item={item} language={language} t={t} />)}</div>
  </section>;
}

export default function CustomerMenu() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [language, setLanguage] = useState(() => localStorage.getItem('language') || 'ar');
  const [activeCategory, setActiveCategory] = useState(categories[0].id);
  const visibleItems = useMemo(() => initialMenuItems, []);
  const t = copy[language];

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#08090a' : '#f6f7f9');
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('data-language', language);
    localStorage.setItem('language', language);
  }, [language]);

  useEffect(() => {
    const sections = categories.map(category => document.getElementById(category.id)).filter(Boolean);
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      setActiveCategory(visible.target.id);
      document.querySelector(`[data-category="${visible.target.id}"]`)?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }, { rootMargin: '-150px 0px -55% 0px', threshold: [0.1, 0.35, 0.6] });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const selectCategory = id => {
    setActiveCategory(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return <div className="app-shell" dir={language === 'ar' ? 'rtl' : 'ltr'}>
    <Header theme={theme} onToggleTheme={() => setTheme(current => current === 'dark' ? 'light' : 'dark')} language={language} onToggleLanguage={() => setLanguage(current => current === 'ar' ? 'en' : 'ar')} t={t} />
    <main><HeroSection t={t} /><CategoryNavigation activeCategory={activeCategory} onSelect={selectCategory} language={language} t={t} />
      <section className="menu-section" id="menu">
        {categories.map(category => <MenuSection key={category.id} category={category} items={visibleItems.filter(item => item.categoryId === category.id)} language={language} t={t} />)}
      </section>
    </main>
    <footer className="footer"><strong>{t.footer}</strong><span>فروج الجواد · Al-Jawad Chicken</span><small>alice ibrahim ©</small></footer>
  </div>;
}
