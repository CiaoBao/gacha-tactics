import{$n as e,Dn as t,Pn as n,Qn as r,c as i,fn as a,i as o,o as s,qr as c,rr as l}from"./common-BOCaQimC.js";/* empty css                */import{s as u}from"./shops-XxX3S9E_.js";var d=[{id:`gorynych`,title:`Змей Горыныч, Гроза Трёх Царств`,key:`heads`,say:`Три головы — и вся нечисть Руси у него на посылках.`,horde:[`chort`,`kikimora`,`solovey`,`vodyanoy`,`likho`,`poludnitsa`,`yaga`,`chudo`],k:.72},{id:`infernal`,title:`Инфернал, Пылающий Исполин`,key:`burn`,say:`Где он ступил — там лава. Из лавы лезут его слуги.`,horde:[`firesprite`,`hellhound`,`lavaslug`,`pyro`,`scorpion`,`demonguard`,`magma`,`efreet`],k:1.08},{id:`ancient`,title:`Древо-прародитель, Лесной Титан`,key:`drain`,say:`Лес встаёт на защиту своего отца — корнем, клыком и стрелой.`,horde:[`sapling`,`direwolf`,`elfarcher`,`boar`,`thornguard`,`dryad`,`werebear`,`treant`],k:1.05}],f=[{dmg:10,gold:150},{dmg:120,cr:25},{dmg:280,gold:400},{dmg:500,cr:50},{dmg:800,gold:800,cr:80}],p=`titans.v2`;function m(){try{return JSON.parse(localStorage.getItem(p)||`{}`)||{}}catch{return{}}}var h=(e,t)=>e[t]??={best:0,tries:0,got:[]},g=e=>localStorage.setItem(p,JSON.stringify(e)),_=e=>f.some((t,n)=>e.best>=t.dmg&&!e.got.includes(n)),v=e=>[e.gold?`${e.gold} 🪙`:``,e.cr?`${e.cr} 💎`:``].filter(Boolean).join(` · `),y=e=>e<0;function b(e,t){let n=-1-e,r=d[n];if(!r)return;let o=m(),s=h(o,r.id);s.tries++;let c=t>s.best;c&&(s.best=t),g(o),S(n),i(c?`Новый рекорд: ${t} урона по боссу!`:`${t} урона. Рекорд — ${s.best}`),c&&a(`win`)}function x(e){let t=m();e.innerHTML=d.map((e,n)=>{let i=c[e.id],a=h(t,e.id),[o,s]=e.title.split(`,`);return`<button class="bs-card ${_(a)?`dot`:``}" data-ti="${n}" style="background-image:url(art/${i.art}_bg.jpg)">
      <img src="art/${i.art}_char.png" alt="">
      <div class="bs-txt"><b>${o}</b><small>${s?.trim()??``}</small>
        <span class="bs-rule">👹 ${r[e.key]}</span>
        <span class="bs-horde">${e.horde.filter(e=>c[e]).map(e=>c[e].icon).join(` `)}</span>
        <span class="bs-rec">Рекорд: <b>${a.best}</b> · попыток ${a.tries}</span></div></button>`}).join(``),e.querySelectorAll(`[data-ti]`).forEach(e=>e.onclick=()=>S(Number(e.dataset.ti)))}function S(o){let p=d[o],_=c[p.id],{box:y,close:b}=u(`boss`),x=()=>{let u=h(m(),p.id);y.innerHTML=`<button class="x ui-x" id="wb-x">✕</button>
      <div class="wb-head" style="background-image:linear-gradient(90deg, rgba(14,8,8,.2), rgba(14,8,8,.92) 62%), url(art/${_.art}_bg.jpg)">
        <img src="art/${_.art}_char.png" alt="">
        <div><div class="wb-week">🏔 Босс</div><h2>${p.title}</h2>
          <div class="wb-say">«${p.say}»</div>
          <div class="wb-rule">👹 ${r[p.key]}</div></div></div>
      <div class="wb-body">
        <div class="wb-col">
          <h4>Как это работает</h4>
          <div class="muted">Босса не убить: он стоит в заднем ряду и прячется за свитой. Каждый раунд он зовёт нового слугу, а с 10-го раунда — по двое. Каждые 5 раундов вся свита крепнет: +60% атаки и +80% здоровья за ступень. В конце каждого раунда босс сам бьёт героя: −${e.base}❤ и ещё −${e.step}❤ за каждую ступень. Бой идёт, пока жив твой герой, — или пока не покинешь его сам (кнопка «Покинуть бой»). Считается весь урон по боссу.</div>
          <div class="wb-best">Твой рекорд: <b>${u.best}</b> <span class="muted">· попыток ${u.tries}</span></div>
          <button class="primary wb-go" id="wb-go">⚔️ В бой с боссом</button>
          <h4>Награды за урон</h4>
          ${f.map((e,t)=>{let n=u.got.includes(t),r=u.best>=e.dmg;return`<div class="wb-step ${n?`got`:r?`ok`:``}"><span class="d">${e.dmg}</span><div class="bar"><i style="width:${Math.min(100,u.best/e.dmg*100)}%"></i></div>
              <span class="r">${v(e)}</span>
              <button data-step="${t}" ${r&&!n?`class="primary"`:`disabled`}>${n?`✔`:`Забрать`}</button></div>`}).join(``)}
        </div>
        <div class="wb-col">
          <h4>Свита</h4>
          <div class="ti-horde">${p.horde.filter(e=>c[e]).map(e=>`<div title="${c[e].name}">${c[e].art?`<img src="art/${c[e].art}_char.png" alt="">`:`<span>${c[e].icon}</span>`}<small>${c[e].name}</small></div>`).join(``)}</div>
          <div class="muted" style="font-size:12px">Награды у каждого босса свои и даются по разу. Попыток сколько угодно — в зачёт идёт лучшая.</div>
        </div>
      </div>`,y.querySelector(`#wb-x`).onclick=b,y.querySelector(`#wb-go`).onclick=()=>{let e=Math.max(1,Math.min(8,1+Math.floor(l()/6))),t={mode:`boss`,ref:-1-o,title:`Босс · ${_.name}`,rules:[],raid:!0,foes:[p.id],first:1,power:e,boss:_.name,bossKey:p.key,horde:p.horde,hordeK:p.k,back:`bosses.html`};localStorage.setItem(`battle.ctx`,JSON.stringify(t)),location.href=`index.html?mode=boss`},y.querySelectorAll(`[data-step]`).forEach(e=>e.onclick=()=>{let r=Number(e.dataset.step),o=f[r],c=m(),l=h(c,p.id);if(l.got.includes(r)||l.best<o.dmg)return;l.got.push(r),g(c);let u=t();u.gold+=o.gold??0,u.crystals+=o.cr??0,n(u),s(),a(`coin`),i(`Награда за ${o.dmg} урона: ${v(o)}`),x()})};x()}o(`bosses`,`Боссы`);var C=document.getElementById(`bs-list`),w=()=>x(C);try{let e=JSON.parse(localStorage.getItem(`battle.result`)||`null`);e?.mode===`boss`&&y(Number(e.ref))&&(localStorage.removeItem(`battle.result`),localStorage.removeItem(`battle.ctx`),setTimeout(()=>{b(Number(e.ref),Number(e.score)||0),w()},400))}catch{}w();