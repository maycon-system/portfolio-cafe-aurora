const use=(id,x,y,s=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${S[id]}</g>`;
const S={
bean:`<ellipse rx="13" ry="18" fill="#6b3a20"/><path d="M0-17C7-6-7 6 0 17" fill="none" stroke="#2c140a" stroke-width="3"/>`,
copo:`<path d="M-24-34H24L17 38H-17Z" fill="#fff8ea"/><path d="M-22-10H22L19 18H-19Z" fill="#e8762c"/><rect x="-28" y="-43" width="56" height="11" rx="4" fill="#3a2015"/>`,
caneca:`<path d="M42-22h14a22 22 0 0 1 0 50H40" fill="none" stroke="#e8762c" stroke-width="11"/><path d="M-46-42H46V32a18 18 0 0 1-18 18H-28A18 18 0 0 1-46 32Z" fill="#e8762c"/><ellipse cy="-42" rx="46" ry="10" fill="#3a1a0c"/><text y="16" text-anchor="middle" font-size="22" font-weight="800" fill="#fff8ea">aurora</text>`,
vapor:`<g fill="none" stroke="#fff8ea" stroke-width="6" stroke-linecap="round" opacity=".75"><path d="M-20 0c-12-16 12-26 0-46"/><path d="M4 0c-12-16 12-26 0-46"/><path d="M28 0c-12-16 12-26 0-46"/></g>`,
pacote:`<path d="M-44-66H44L50 70H-50Z" fill="#7a4326"/><rect x="-46" y="-82" width="92" height="20" rx="3" fill="#5b2f19"/><rect x="-35" y="-32" width="70" height="66" rx="5" fill="#fff8ea"/><text y="-4" text-anchor="middle" font-size="17" font-weight="800" fill="#3a2015">Café</text><text y="16" text-anchor="middle" font-size="17" font-weight="800" fill="#e8762c">Aurora</text><text y="56" text-anchor="middle" font-size="13" fill="#fff8ea">250 g</text>`,
relogio:`<circle cx="-32" cy="-48" r="17" fill="#e8762c"/><circle cx="32" cy="-48" r="17" fill="#e8762c"/><circle r="56" fill="#e8762c"/><circle r="45" fill="#fff8ea"/><path d="M0 0V-34M0 0L-13 22" stroke="#3a2015" stroke-width="7" stroke-linecap="round"/><path d="M-34 46l-12 18M34 46l12 18" stroke="#3a2015" stroke-width="9" stroke-linecap="round"/>`
};
const mesa=(c,y=390)=>`<rect y="${y}" width="270" height="${480-y}" fill="${c}"/>`;
let r=7;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;
const chuva=(n,x,w,y,h,s=1)=>Array.from({length:n},()=>use('bean',x+rnd()*w,y+rnd()*h,s*(.8+rnd()*.4),rnd()*180)).join('');
S.pote=`<rect x="-45" y="-60" width="90" height="120" rx="12" fill="#fff8ea" opacity=".55"/><rect x="-50" y="-78" width="100" height="20" rx="5" fill="#e8762c"/><path d="M-30 52h60" stroke="#6b3a20" stroke-width="5" stroke-dasharray="7 10"/>`;
S.porta=`<rect x="-70" y="-150" width="140" height="290" fill="#8a4a26"/><rect x="-52" y="-130" width="104" height="100" fill="#74391b"/><rect x="-52" y="-10" width="104" height="120" fill="#74391b"/><circle cx="52" cy="0" r="7" fill="#ffd58a"/>`;
S.caixa=`<rect x="-42" y="-30" width="84" height="62" fill="#d9a566"/><rect x="-9" y="-30" width="18" height="62" fill="#e8762c"/>`;
S.geladeira=`<rect x="-65" y="-125" width="130" height="250" rx="12" fill="#e9eeea"/><path d="M-65-35H65" stroke="#8a9a92" stroke-width="4"/><path d="M-46-90v34M-46-12v50" stroke="#5f6f68" stroke-width="8" stroke-linecap="round"/>`;
S.colher=`<ellipse cx="0" cy="0" rx="34" ry="22" fill="#d8d8d2"/><path d="M30 0H120" stroke="#d8d8d2" stroke-width="12" stroke-linecap="round"/><ellipse cy="-9" rx="28" ry="15" fill="#6b3a20"/>`;
S.rosto=`<circle r="58" fill="#c98f66"/><path d="M-60-8C-75-75-20-85 0-68C25-88 75-70 60-8C40-40-40-40-60-8Z" fill="#3a2015"/><path d="M-33 4h22M11 4h22M-12 32q12-9 24 0" stroke="#26120a" stroke-width="5" stroke-linecap="round" fill="none"/>`;
S.x=`<path d="M-26-26L26 26M26-26L-26 26" stroke="#d1321f" stroke-width="13" stroke-linecap="round"/>`;
const F=(txt,fala,bg,cor,cena,tempo='')=>`<div class="q"><div class="tela" style="background:${bg}"><svg viewBox="0 0 270 480">${cena}</svg><div class="txt" style="color:${cor}">${txt}</div></div><p class="fala">${tempo?`<b>${tempo}</b>`:''}${fala}</p></div>`;
const T=(n,nome,desc,corpo)=>`<section class="t"><div><p class="pos">Teste ${n}/61</p><h2>${nome}</h2><p>${desc}</p></div><div class="fr">${corpo}</div></section>`;
