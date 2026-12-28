/* Counts visits and clicks on WhatsApp, phone and map links (hit.php). No cookies and no personal details.
   Opening a page once with ?me=1 stops counting on that device; ?me=0 counts it again. */
(()=>{const q=new URLSearchParams(location.search),url=new URL('hit.php',document.currentScript.src).href,own=location.hostname;
const get=(st,k)=>{try{return st.getItem(k)}catch(e){return null}},set=(st,k,v)=>{try{v===null?st.removeItem(k):st.setItem(k,v)}catch(e){}};
const note=t=>{const d=document.createElement('div');d.setAttribute('role','status');d.textContent=t;d.style.cssText='position:fixed;inset:auto 16px 16px;z-index:9999;max-width:420px;margin:auto;padding:16px 20px;border-radius:16px;background:#14161f;color:#fff;font:500 17px/1.5 Heebo,Arial,sans-serif;text-align:center;box-shadow:0 0 0 1px #e7b968';document.body.append(d);setTimeout(()=>d.remove(),6000)};
if(q.has('me')){const off=q.get('me')!=='0';set(localStorage,'count-me',off?'no':null);addEventListener('DOMContentLoaded',()=>note(off?'המכשיר הזה לא ייספר יותר בנתוני האתר':'המכשיר הזה נספר שוב בנתוני האתר'))}
if(get(localStorage,'count-me')==='no'||navigator.webdriver||/bot|crawl|spider|lighthouse|headless|preview/i.test(navigator.userAgent)){window.countClick=()=>{};return}
const paid=q.has('gclid')||q.has('gbraid')||q.has('wbraid')||q.get('utm_medium')==='cpc';
let s=get(sessionStorage,'count-from');
if(!s||paid){let h='';try{h=new URL(document.referrer).hostname}catch(e){}
 s=paid?'ads':/chatgpt|openai|perplexity|gemini\.google|claude\.ai|copilot/.test(h)||/chatgpt|openai|perplexity/.test(q.get('utm_source')||'')?'ai':!h||h===own?'direct':/(^|\.)google\./.test(h)?'google':/bing\.com|duckduckgo|yahoo|ecosia/.test(h)?'search':/instagram|facebook|fb\.|tiktok|youtube|whatsapp/.test(h)?'social':/(^|\.)updos\.co\.il$/.test(h)?'updos':'other';
 set(sessionStorage,'count-from',s)}
const p=location.pathname.replace(/^\/+|\/+$/g,'').replace(/\.html$/,'').replace(/^index$/,'')||'home';
const send=k=>{try{navigator.sendBeacon(url,new URLSearchParams({p,k,s}))}catch(e){}};
let seen=get(sessionStorage,'count-visit')==='1';const visit=()=>{if(seen)return;seen=true;set(sessionStorage,'count-visit','1');send('visit')};
const start=()=>document.visibilityState==='visible'&&setTimeout(()=>document.visibilityState==='visible'&&visit(),2000);start();document.addEventListener('visibilitychange',start);
let last=-1e4;const click=k=>{const n=performance.now();if(n-last<1500)return;last=n;visit();send(k)};window.countClick=click;
document.addEventListener('click',e=>{const a=e.isTrusted&&e.target.closest&&e.target.closest('a[href]');if(!a)return;const u=a.href;
 const k=/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(u)?'whatsapp':/^tel:/.test(u)?'phone':/^https:\/\/(waze\.com|www\.google\.com\/maps|maps\.)/.test(u)?'map':'';if(k)click(k)},true)})();
