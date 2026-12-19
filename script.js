const menuButton=document.querySelector(".menu-toggle");const nav=document.querySelector("#primary-nav");
function closeNavigation(){if(!menuButton||!nav)return;nav.classList.remove("open");menuButton.setAttribute("aria-expanded","false");menuButton.setAttribute("aria-label","Open navigation")}
menuButton?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));menuButton.setAttribute("aria-label",open?"Close navigation":"Open navigation")});
nav?.querySelectorAll("a").forEach(link=>link.addEventListener("click",closeNavigation));
document.addEventListener("keydown",event=>{if(event.key==="Escape")closeNavigation()});
const year=document.querySelector("#year");if(year)year.textContent=new Date().getFullYear();