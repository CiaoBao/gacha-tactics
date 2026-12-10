import{En as e,Kr as t,Nn as n,Qn as r,Zn as i,c as a,fn as o,i as s,nr as c,o as l}from"./common-DeeIiQM9.js";/* empty css                */import{s as u}from"./shops-Bz00jhoH.js";var d=[{id:`gorynych`,title:`Змей Горыныч, Гроза Трёх Царств`,key:`heads`,say:`Три головы — и вся нечисть Руси у него на посылках.`,horde:[`chort`,`kikimora`,`solovey`,`vodyanoy`,`likho`,`poludnitsa`,`yaga`,`chudo`],k:.72},{id:`infernal`,title:`Инфернал, Пылающий Исполин`,key:`burn`,say:`Где он ступил — там лава. Из лавы лезут его слуги.`,horde:[`firesprite`,`hellhound`,`lavaslug`,`pyro`,`scorpion`,`demonguard`,`magma`,`efreet`],k:1.08},{id:`ancient`,title:`Древо-прародитель, Лесной Титан`,key:`drain`,say:`Лес встаёт на защиту своего отца — корнем, клыком и стрелой.`,horde:[`sapling`,`direwolf`,`elfarcher`,`boar`,`thornguard`,`dryad`,`werebear`,`treant`],k:1.05}],f=[{dmg:10,gold:150},{dmg:120,cr:25},{dmg:280,gold:400},{dmg:500,cr:50},{dmg:800,gold:800,cr:80}],p=`titans.v2`;function m(){try{return JSON.parse(localStorage.getItem(p)||`{}`)||{}}catch{return{}}}var h=(e,t)=>e[t]??={best:0,tries:0,got:[]},g=e=>localStorage.setItem(p,JSON.stringify(e)),_=e=>f.some((t,n)=>e.best>=t.dmg&&!e.got.includes(n)),v=e=>[e.gold?`${e.gold} 🪙`:``,e.cr?`${e.cr} 💎`:``].filter(Boolean).join(` · `),y=e=>e<0;function b(e,t){let n=-1-e,r=d[n];if(!r)return;let i=m(),s=h(i,r.id);s.tries++;let c=t>s.best;c&&(s.best=t),g(i),S(n),a(c?`Новый рекорд: ${t} урона по боссу!`:`${t} урона. Рекорд — ${s.best}`),c&&o(`win`)}function x(e){let n=m();e.innerHTML=d.map((e,r)=>{let a=t[e.id],o=h(n,e.id),[s,c]=e.title.split(`,`);return`<button class="bs-card ${_(o)?`dot`:``}" data-ti="${r}" style="background-image:url(art/${a.art}_bg.jpg)">
      <img src="art/${a.art}_char.png" alt="">
      <div class="bs-txt"><b>${s}</b><small>${c?.trim()??``}</small>
        <span class="bs-rule">👹 ${i[e.key]}</span>
        <span class="bs-horde">${e.horde.filter(e=>t[e]).map(e=>t[e].icon).join(` `)}</span>
        <span class="bs-rec">Рекорд: <b>${o.best}</b> · попыток ${o.tries}</span></div></button>`}).join(``),e.querySelectorAll(`[data-ti]`).forEach(e=>e.onclick=()=>S(Number(e.dataset.ti)))}function S(s){let p=d[s],_=t[p.id],{box:y,close:b}=u(`boss`),x=()=>{let u=h(m(),p.id);y.innerHTML=`<button class="x ui-x" id="wb-x">✕</button>
      <div class="wb-head" style="background-image:linear-gradient(90deg, rgba(14,8,8,.2), rgba(14,8,8,.92) 62%), url(art/${_.art}_bg.jpg)">
        <img src="art/${_.art}_char.png" alt="">
        <div><div class="wb-week">🏔 Босс</div><h2>${p.title}</h2>
          <div class="wb-say">«${p.say}»</div>
          <div class="wb-rule">👹 ${i[p.key]}</div></div></div>
      <div class="wb-body">
        <div class="wb-col">
          <h4>Как это работает</h4>
          <div class="muted">Босса не убить: он стоит в заднем ряду и прячется за свитой. Каждый раунд он зовёт нового слугу, а с 10-го раунда — по двое. Каждые 5 раундов вся свита крепнет: +60% атаки и +80% здоровья за ступень. В конце каждого раунда босс сам бьёт героя: −${r.base}❤ и ещё −${r.step}❤ за каждую ступень. Бой идёт, пока жив твой герой, — или пока не покинешь его сам (кнопка «Покинуть бой»). Считается весь урон по боссу.</div>
          <div class="wb-best">Твой рекорд: <b>${u.best}</b> <span class="muted">· попыток ${u.tries}</span></div>
          <button class="primary wb-go" id="wb-go">⚔️ В бой с боссом</button>
          <h4>Награды за урон</h4>
          ${f.map((e,t)=>{let n=u.got.includes(t),r=u.best>=e.dmg;return`<div class="wb-step ${n?`got`:r?`ok`:``}"><span class="d">${e.dmg}</span><div class="bar"><i style="width:${Math.min(100,u.best/e.dmg*100)}%"></i></div>
              <span class="r">${v(e)}</span>
              <button data-step="${t}" ${r&&!n?`class="primary"`:`disabled`}>${n?`✔`:`Забрать`}</button></div>`}).join(``)}
        </div>
        <div class="wb-col">
          <h4>Свита</h4>
          <div class="ti-horde">${p.horde.filter(e=>t[e]).map(e=>`<div title="${t[e].name}">${t[e].art?`<img src="art/${t[e].art}_char.png" alt="">`:`<span>${t[e].icon}</span>`}<small>${t[e].name}</small></div>`).join(``)}</div>
          <div class="muted" style="font-size:12px">Награды у каждого босса свои и даются по разу. Попыток сколько угодно — в зачёт идёт лучшая.</div>
        </div>
      </div>`,y.querySelector(`#wb-x`).onclick=b,y.querySelector(`#wb-go`).onclick=()=>{let e=Math.max(1,Math.min(8,1+Math.floor(c()/6))),t={mode:`boss`,ref:-1-s,title:`Босс · ${_.name}`,rules:[],raid:!0,foes:[p.id],first:1,power:e,boss:_.name,bossKey:p.key,horde:p.horde,hordeK:p.k,back:`bosses.html`};localStorage.setItem(`battle.ctx`,JSON.stringify(t)),location.href=`index.html?mode=boss`},y.querySelectorAll(`[data-step]`).forEach(t=>t.onclick=()=>{let r=Number(t.dataset.step),i=f[r],s=m(),c=h(s,p.id);if(c.got.includes(r)||c.best<i.dmg)return;c.got.push(r),g(s);let u=e();u.gold+=i.gold??0,u.crystals+=i.cr??0,n(u),l(),o(`coin`),a(`Награда за ${i.dmg} урона: ${v(i)}`),x()})};x()}s(`bosses`,`Боссы`);var C=document.getElementById(`bs-list`),w=()=>x(C);try{let e=JSON.parse(localStorage.getItem(`battle.result`)||`null`);e?.mode===`boss`&&y(Number(e.ref))&&(localStorage.removeItem(`battle.result`),localStorage.removeItem(`battle.ctx`),setTimeout(()=>{b(Number(e.ref),Number(e.score)||0),w()},400))}catch{}w();