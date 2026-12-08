// GTM + GA4 with consent mode v2 (analytics granted, ads denied). Set NEXT_PUBLIC_GTM_ID at build; nothing renders without it.
const id = process.env.NEXT_PUBLIC_GTM_ID ?? "";
const ok = /^GTM-[A-Z0-9]+$/.test(id);

export function GtmHead() {
  if (!ok) return null;
  const js = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-cta]');if(a)dataLayer.push({event:'cta_click',cta_text:(a.getAttribute('data-cta')||a.textContent||'').trim().slice(0,60),link_url:a.href||''});var m=e.target.closest&&e.target.closest('a[href^="mailto:"]');if(m)dataLayer.push({event:'generate_lead',form:'mailto'});});(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${id}');`;
  return <script dangerouslySetInnerHTML={{ __html: js }} />;
}

export function GtmBody() {
  if (!ok) return null;
  return (
    <noscript>
      <iframe src={`https://www.googletagmanager.com/ns.html?id=${id}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} />
    </noscript>
  );
}
