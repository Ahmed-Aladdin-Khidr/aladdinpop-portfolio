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

// One-year opt-out gate; source: linkedin tools/analytics/ap-tracking-preference.js
const preference = String.raw`(function(){var key='ap_tracking',now=Date.now(),year=365*24*60*60*1000;var parse=function(v){var m=/^([01])\.(\d+)$/.exec(v||'');return m&&+m[2]>now?{allow:m[1]==='1',until:+m[2]}:null;};var q=/(?:^|[?&])ap_notrack=([01])(?:&|$)/.exec(location.search),saved=null,cookie=null;try{var m=document.cookie.match(/(?:^|;\s*)ap_tracking=([01]\.\d+)(?:;|$)/);cookie=parse(m&&m[1]);}catch(e){}try{saved=parse(localStorage.getItem(key));}catch(e){}var preference=cookie||saved;if(q){preference={allow:q[1]==='0',until:now+year};var value=(preference.allow?'1':'0')+'.'+preference.until;try{localStorage.setItem(key,value);}catch(e){}var own=/^(?:www\.|secure\.|bloom\.|booking\.|markets\.|ui\.)?aladdinpop\.com$/i.test(location.hostname);try{document.cookie=key+'='+value+'; Max-Age=31536000; Path=/; SameSite=Lax'+(own?'; Domain=aladdinpop.com':'')+(location.protocol==='https:'?'; Secure':'');}catch(e){}}else if(cookie){try{localStorage.setItem(key,(cookie.allow?'1':'0')+'.'+cookie.until);}catch(e){}}else if(!saved){try{localStorage.removeItem(key);}catch(e){}}window.apTrackingDisabled=!!preference&&!preference.allow;if(window.apTrackingDisabled){window.gtag=window.track=window.wpsTrack=function(){};}})();`;
const gated = (js: string) => `(function(){${preference}if(window.apTrackingDisabled)return;${js}})();`;

const base = `window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments);};gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});try{var c=(location.search.match(/[?&]utm_content=(c\\d{1,5})(?:&|\$)/i)||[])[1];if(c)localStorage.setItem('ap_cid',c.toLowerCase());c=localStorage.getItem('ap_cid');if(c)gtag('set','user_properties',{contact_id:c});}catch(e){}
try{if(/utm_/.test(location.search))sessionStorage.setItem('ap_utm',location.search);}catch(e){}
window.track=function(e,p){gtag('event',e,p||{});};
${okGa ? bridge : ""}
${session}
${okGa ? `gtag('event','page_view',{send_to:'${ga}'});` : ""}
document.addEventListener('click',function(e){var t=e.target;if(!t.closest)return;var cv=t.closest('a[data-cv-version]');if(cv)track('cv_download',{cv_version:cv.getAttribute('data-cv-version'),cv_placement:cv.getAttribute('data-cv-placement'),file_name:cv.getAttribute('href'),file_extension:'pdf',link_url:cv.href,transport_type:'beacon'});var a=t.closest('[data-cta]');if(a)track('cta_click',{cta_text:(a.getAttribute('data-cta')||a.textContent||'').trim().slice(0,60),link_url:a.href||''});if(t.closest('a[href^="'+'mail'+'to:"]'))track('mailto_click',{form:'mailto'});});`;

export function GtmHead() {
  if (okGtm) {
    const js = `${base}(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});function go(){if(window.apTrackingDisabled)return;var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);}var t=0;function soon(){if(!t)t=setTimeout(go,0);}['pointerdown','keydown','scroll'].forEach(function(e){w.addEventListener(e,soon,{once:true,passive:true});});w.addEventListener('load',function(){setTimeout(soon,3000);});})(window,document,'script','dataLayer','${gtm}');`;
    return <script dangerouslySetInnerHTML={{ __html: gated(js) }} />;
  }
  if (!okGa) return null;
  const js = `${base}gtag('js',new Date());gtag('config','${ga}');var loader=document.createElement('script');loader.async=true;loader.src='https://www.googletagmanager.com/gtag/js?id=${ga}';document.head.appendChild(loader);`;
  return <script dangerouslySetInnerHTML={{ __html: gated(js) }} />;
}

// GA4 requires JavaScript. No noscript loader: it cannot honor browser opt-out.
export function GtmBody() {
  return null;
}
