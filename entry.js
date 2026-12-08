(() => {
  let language;
  try { language = localStorage.getItem('gallerist-language'); } catch {}
  if (language !== 'ru' && language !== 'en') {
    const locales = [...(navigator.languages || []), navigator.language, navigator.systemLanguage];
    try { locales.push(Intl.DateTimeFormat().resolvedOptions().locale); } catch {}
    language = locales.some(tag => /^ru(?:[-_]|$)/i.test(tag || '')) ? 'ru' : 'en';
  }
  location.replace('/' + language + '/' + location.search + location.hash);
})();
