/* Social buttons for Aslam Barkaati (used on /aslam and the About page) */
(function(){
const I={
youtube:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/></svg>',
instagram:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none"/></svg>',
facebook:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8.5V6.6c0-.9.6-1.1 1-1.1h2.6V1.6L14 1.6c-4 0-4.9 3-4.9 4.9v2H6.8v4h2.3V22.4H14V12.5h3.3l.4-4H14z"/></svg>',
x:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.8 2.5h3.3l-7.2 8.2 8.5 10.8h-6.6l-5.2-6.7-5.9 6.7H1.4l7.7-8.8L1 2.5h6.8l4.7 6.1 5.3-6.1zm-1.2 17.1h1.8L7.6 4.3H5.6l11 15.3z"/></svg>'};
window.aslamSocials=function(el,list){if(!el)return;
  el.innerHTML=(list||[]).map(s=>{const ic=I[s.id]||'';
    return s.url?`<a class="soc soc-${s.id}" href="${s.url}" target="_blank" rel="noopener" aria-label="Aslam Barkaati on ${s.label}"><span class="soc-ic">${ic}</span><span class="soc-l">${s.label}</span></a>`
                :`<span class="soc soc-${s.id} is-soon" aria-label="${s.label} coming soon"><span class="soc-ic">${ic}</span><span class="soc-l">${s.label}<small>Soon</small></span></span>`}).join('')};
})();
