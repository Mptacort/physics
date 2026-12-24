const googleID = "G-7538H2JJRL";
const metrikaID = "";
function loadTag(url) {
 const tag = document.createElement("script");
 tag.src = url;
 tag.async = true;
 document.head.appendChild(tag);
}
if (location.protocol === "https:") {
 if (/^G-[A-Z0-9]+$/.test(googleID)) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){ window.dataLayer.push(arguments); };
  gtag("js", new Date());
  gtag("config", googleID);
  loadTag("https://www.googletagmanager.com/gtag/js?id="+googleID);
 }
 if (/^[1-9]\d+$/.test(metrikaID)) {
  window.ym = function(){ (ym.a=ym.a||[]).push(arguments); };
  ym.l = Date.now();
  ym(Number(metrikaID),"init",{clickmap:true,trackLinks:true,accurateTrackBounce:true});
  loadTag("https://mc.yandex.ru/metrika/tag.js");
 }
}
