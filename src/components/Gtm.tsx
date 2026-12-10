// GA4 via gtag.js (or GTM if NEXT_PUBLIC_GTM_ID is set), consent mode v2: analytics granted, ads denied.
// gtm.js loads on the first scroll/tap/key or 3 s after load, so it stays out of first paint and blocking time.
// dataLayer pushes made before that are queued and sent when it loads.
// Custom events go through dataLayer pushes so GTM can replace gtag later without code changes.
const ga = process.env.NEXT_PUBLIC_GA_ID ?? "G-EHXT2SKFGH";
const gtm = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-NXKZS4X2";
const okGa = /^G-[A-Z0-9]+$/.test(ga);
const okGtm = /^GTM-[A-Z0-9]+$/.test(gtm);

const base = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});try{var c=(location.search.match(/[?&]utm_content=(c\\d{1,5})(?:&|\$)/i)||[])[1];if(c)localStorage.setItem('ap_cid',c.toLowerCase());c=localStorage.getItem('ap_cid');if(c)gtag('set','user_properties',{contact_id:c});}catch(e){}
try{if(/utm_/.test(location.search))sessionStorage.setItem('ap_utm',location.search);}catch(e){}
window.track=function(e,p){gtag('event',e,p||{});};
document.addEventListener('click',function(e){var t=e.target;if(!t.closest)return;var a=t.closest('[data-cta]');if(a)track('cta_click',{cta_text:(a.getAttribute('data-cta')||a.textContent||'').trim().slice(0,60),link_url:a.href||''});if(t.closest('a[href^="'+'mail'+'to:"]'))track('generate_lead',{form:'mailto'});});`;

export function GtmHead() {
  if (okGtm) {
    const js = `${base}(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});function go(){var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);}var t=0;function soon(){if(!t)t=setTimeout(go,0);}['pointerdown','keydown','scroll'].forEach(function(e){w.addEventListener(e,soon,{once:true,passive:true});});w.addEventListener('load',function(){setTimeout(soon,3000);});})(window,document,'script','dataLayer','${gtm}');`;
    return <script dangerouslySetInnerHTML={{ __html: js }} />;
  }
  if (!okGa) return null;
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: `${base}gtag('js',new Date());gtag('config','${ga}');` }} />
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} />
    </>
  );
}

export function GtmBody() {
  if (!okGtm) return null;
  return (
    <noscript>
      <iframe src={`https://www.googletagmanager.com/ns.html?id=${gtm}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} />
    </noscript>
  );
}
