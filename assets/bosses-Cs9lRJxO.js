import{Mn as e,Tn as t,Vr as n,Xn as r,a as i,er as a,r as o,s,un as c}from"./common-CggZyHU9.js";/* empty css                */import{s as l}from"./shops-DF0L7P5O.js";var u=[{id:`gorynych`,title:`Змей Горыныч, Гроза Трёх Царств`,key:`heads`,say:`Три головы — и вся нечисть Руси у него на посылках.`,horde:[`chort`,`kikimora`,`solovey`,`vodyanoy`,`likho`,`poludnitsa`,`yaga`,`chudo`],k:.72},{id:`infernal`,title:`Инфернал, Пылающий Исполин`,key:`burn`,say:`Где он ступил — там лава. Из лавы лезут его слуги.`,horde:[`firesprite`,`hellhound`,`lavaslug`,`pyro`,`scorpion`,`demonguard`,`magma`,`efreet`],k:1.08},{id:`ancient`,title:`Древо-прародитель, Лесной Титан`,key:`drain`,say:`Лес встаёт на защиту своего отца — корнем, клыком и стрелой.`,horde:[`sapling`,`direwolf`,`elfarcher`,`boar`,`thornguard`,`dryad`,`werebear`,`treant`],k:1.05}],d=[{dmg:10,gold:150},{dmg:120,cr:25},{dmg:280,gold:400},{dmg:500,cr:50},{dmg:800,gold:800,cr:80}],f=`titans.v2`;function p(){try{return JSON.parse(localStorage.getItem(f)||`{}`)||{}}catch{return{}}}var m=(e,t)=>e[t]??={best:0,tries:0,got:[]},h=e=>localStorage.setItem(f,JSON.stringify(e)),g=e=>d.some((t,n)=>e.best>=t.dmg&&!e.got.includes(n)),_=e=>[e.gold?`${e.gold} 🪙`:``,e.cr?`${e.cr} 💎`:``].filter(Boolean).join(` · `),v=e=>e<0;function y(e,t){let n=-1-e,r=u[n];if(!r)return;let i=p(),a=m(i,r.id);a.tries++;let o=t>a.best;o&&(a.best=t),h(i),x(n),s(o?`Новый рекорд: ${t} урона по боссу!`:`${t} урона. Рекорд — ${a.best}`),o&&c(`win`)}function b(e){let t=p();e.innerHTML=u.map((e,i)=>{let a=n[e.id],o=m(t,e.id),[s,c]=e.title.split(`,`);return`<button class="bs-card ${g(o)?`dot`:``}" data-ti="${i}" style="background-image:url(art/${a.art}_bg.jpg)">
      <img src="art/${a.art}_char.png" alt="">
      <div class="bs-txt"><b>${s}</b><small>${c?.trim()??``}</small>
        <span class="bs-rule">👹 ${r[e.key]}</span>
        <span class="bs-horde">${e.horde.filter(e=>n[e]).map(e=>n[e].icon).join(` `)}</span>
        <span class="bs-rec">Рекорд: <b>${o.best}</b> · попыток ${o.tries}</span></div></button>`}).join(``),e.querySelectorAll(`[data-ti]`).forEach(e=>e.onclick=()=>x(Number(e.dataset.ti)))}function x(o){let f=u[o],g=n[f.id],{box:v,close:y}=l(`boss`),b=()=>{let l=m(p(),f.id);v.innerHTML=`<button class="x ui-x" id="wb-x">✕</button>
      <div class="wb-head" style="background-image:linear-gradient(90deg, rgba(14,8,8,.2), rgba(14,8,8,.92) 62%), url(art/${g.art}_bg.jpg)">
        <img src="art/${g.art}_char.png" alt="">
        <div><div class="wb-week">🏔 Босс</div><h2>${f.title}</h2>
          <div class="wb-say">«${f.say}»</div>
          <div class="wb-rule">👹 ${r[f.key]}</div></div></div>
      <div class="wb-body">
        <div class="wb-col">
          <h4>Как это работает</h4>
          <div class="muted">Босса не убить: он стоит в заднем ряду и прячется за свитой. Каждый раунд он зовёт нового слугу, а с 10-го раунда — по двое. Каждые 5 раундов вся свита крепнет: +60% атаки и +80% здоровья за ступень. Бой идёт, пока жив твой герой, — или пока не покинешь его сам (кнопка «Покинуть бой»). Считается весь урон по боссу.</div>
          <div class="wb-best">Твой рекорд: <b>${l.best}</b> <span class="muted">· попыток ${l.tries}</span></div>
          <button class="primary wb-go" id="wb-go">⚔️ В бой с боссом</button>
          <h4>Награды за урон</h4>
          ${d.map((e,t)=>{let n=l.got.includes(t),r=l.best>=e.dmg;return`<div class="wb-step ${n?`got`:r?`ok`:``}"><span class="d">${e.dmg}</span><div class="bar"><i style="width:${Math.min(100,l.best/e.dmg*100)}%"></i></div>
              <span class="r">${_(e)}</span>
              <button data-step="${t}" ${r&&!n?`class="primary"`:`disabled`}>${n?`✔`:`Забрать`}</button></div>`}).join(``)}
        </div>
        <div class="wb-col">
          <h4>Свита</h4>
          <div class="ti-horde">${f.horde.filter(e=>n[e]).map(e=>`<div title="${n[e].name}">${n[e].art?`<img src="art/${n[e].art}_char.png" alt="">`:`<span>${n[e].icon}</span>`}<small>${n[e].name}</small></div>`).join(``)}</div>
          <div class="muted" style="font-size:12px">Награды у каждого босса свои и даются по разу. Попыток сколько угодно — в зачёт идёт лучшая.</div>
        </div>
      </div>`,v.querySelector(`#wb-x`).onclick=y,v.querySelector(`#wb-go`).onclick=()=>{let e=Math.max(1,Math.min(8,1+Math.floor(a()/6))),t={mode:`boss`,ref:-1-o,title:`Босс · ${g.name}`,rules:[],raid:!0,foes:[f.id],first:1,power:e,boss:g.name,bossKey:f.key,horde:f.horde,hordeK:f.k,back:`bosses.html`};localStorage.setItem(`battle.ctx`,JSON.stringify(t)),location.href=`index.html?mode=boss`},v.querySelectorAll(`[data-step]`).forEach(n=>n.onclick=()=>{let r=Number(n.dataset.step),a=d[r],o=p(),l=m(o,f.id);if(l.got.includes(r)||l.best<a.dmg)return;l.got.push(r),h(o);let u=t();u.gold+=a.gold??0,u.crystals+=a.cr??0,e(u),i(),c(`coin`),s(`Награда за ${a.dmg} урона: ${_(a)}`),b()})};b()}o(`bosses`,`Боссы`);var S=document.getElementById(`bs-list`),C=()=>b(S);try{let e=JSON.parse(localStorage.getItem(`battle.result`)||`null`);e?.mode===`boss`&&v(Number(e.ref))&&(localStorage.removeItem(`battle.result`),localStorage.removeItem(`battle.ctx`),setTimeout(()=>{y(Number(e.ref),Number(e.score)||0),C()},400))}catch{}C();