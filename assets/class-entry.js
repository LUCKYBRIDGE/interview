// GitHub Pages is cross-site. A top-level visit lets the class server check its Lax
// cookie. No student data, activity URL, draft, or identity leaves the browser.
(() => {
  if (location.hostname !== 'luckybridge.github.io') return;
  if (parent !== window) {
    try { if (parent.location.origin === location.origin && parent.location.pathname.startsWith('/interview/')) return; } catch {}
    document.documentElement.hidden=true;
    return;
  }
  const key='knol-discuss-entry';
  const returned=new URLSearchParams(location.search).get('checked');
  try {
    const previous=JSON.parse(sessionStorage.getItem(key)||'null');
    sessionStorage.removeItem(key);
    if (returned && previous?.ticket===returned && Date.now()-previous.at<60000) {
      history.replaceState(null,'',location.pathname+previous.search+previous.hash);
      window.addEventListener('pageshow',e=>{if(e.persisted)location.reload();});
      return;
    }
    const ticket=crypto.randomUUID();
    sessionStorage.setItem(key,JSON.stringify({ticket,at:Date.now(),search:location.search,hash:location.hash}));
    document.documentElement.hidden=true;
    const page=location.pathname.endsWith('workroom.html')?'workroom':'index';
    location.replace('https://story.knolquiz.com/api/v1/class/record-access/'+page+'/'+ticket);
  } catch {
    document.documentElement.hidden=true;
    location.replace('https://story.knolquiz.com/class-desk?from=interview');
  }
})();
