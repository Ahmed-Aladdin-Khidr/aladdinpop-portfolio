// GA4 via gtag.js (or GTM if NEXT_PUBLIC_GTM_ID is set), consent mode v2: analytics granted, ads denied.
// gtm.js loads on the first scroll/tap/key or 3 s after load, so it stays out of first paint and blocking time.
// dataLayer pushes made before that are queued and sent when it loads.
// Custom events go through dataLayer pushes so GTM can replace gtag later without code changes.
const ga = process.env.NEXT_PUBLIC_GA_ID ?? "G-EHXT2SKFGH";
const gtm = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-NXKZS4X2";
const okGa = /^G-[A-Z0-9]+$/.test(ga);
const okGtm = /^GTM-[A-Z0-9]+$/.test(gtm);

// Own-device marking (?ap_internal=1), session/visitor ids and time_mark events; source: linkedin repo tools/analytics/ap-session.js
const session = `(function(){try{var q=location.search.match(/[?&]ap_internal=([01])/);if(q)localStorage.setItem('ap_int',q[1]);var int=localStorage.getItem('ap_int')==='1';var r=function(){return Math.random().toString(36).slice(2,10)};var vid=localStorage.getItem('ap_vid')||r();localStorage.setItem('ap_vid',vid);var sid=sessionStorage.getItem('ap_sid')||(Date.now().toString(36)+r());sessionStorage.setItem('ap_sid',sid);var p={ap_sid:sid,ap_vid:vid,ap_int:int?'1':'0'};if(int)p.traffic_type='internal';gtag('set',p);gtag('set','user_properties',{ap_int:int?'1':'0'});var marks=[10,30,60,180,600],sec=+(sessionStorage.getItem('ap_sec')||0),i=0;while(i<marks.length&&sec>=marks[i])i++;setInterval(function(){if(document.visibilityState!=='visible')return;sec++;sessionStorage.setItem('ap_sec',sec);if(i<marks.length&&sec>=marks[i]){gtag('event','time_mark',{ap_sec:marks[i]});i++;}},1000);}catch(e){}})();`;

// Explicit first-party event defaults; source: linkedin tools/analytics/ap-gtag-bridge.js
const bridge = `(function(){var send=window.gtag,defaults={};if(typeof send!=='function')return;window.gtag=function(){var a=Array.prototype.slice.call(arguments);if(a[0]==='set'&&a[1]&&typeof a[1]==='object'&&a[1].ap_sid)defaults=a[1];if(a[0]==='event')a[2]=Object.assign({},defaults,a[2]||{});return send.apply(this,a);};gtag('set','send_page_view',false);})();`;

const base = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});try{var c=(location.search.match(/[?&]utm_content=(c\\d{1,5})(?:&|\$)/i)||[])[1];if(c)localStorage.setItem('ap_cid',c.toLowerCase());c=localStorage.getItem('ap_cid');if(c)gtag('set','user_properties',{contact_id:c});}catch(e){}
try{if(/utm_/.test(location.search))sessionStorage.setItem('ap_utm',location.search);}catch(e){}
window.track=function(e,p){gtag('event',e,p||{});};
${okGa ? bridge : ""}
${session}
${okGa ? `gtag('event','page_view',{send_to:'${ga}'});` : ""}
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
