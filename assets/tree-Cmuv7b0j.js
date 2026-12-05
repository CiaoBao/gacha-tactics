import{Ar as e,Cr as t,Dr as n,Er as r,Or as i,Sr as a,_r as o,br as s,gr as c,hr as l,jr as u,kr as d,mr as f,r as p,wr as m,yr as h}from"./common-Qk7fztrs.js";/* empty css                */p(`tree`,`Дерево героя`);var g=m(),_=t(),v=document.getElementById(`tree`),y=[``,`Ярус I`,`Ярус II`,`Ярус III`,`Ярус IV`];function b(){for(let t=0;t<200&&e(g)>_;t++){let e=[...c].reverse().find(e=>r(g,e.id)&&h(g,e.id));if(!e){g={};break}g[e.id]--,g[e.id]||delete g[e.id]}}function x(){b(),d(g);let t=_-e(g),p=a();v.innerHTML=`
    <div class="panel tree-head">
      <div><h2>🌳 Дерево героя <span class="exp">эксперимент</span></h2>
        <div class="muted">Нажми на навык — +1 ранг, правой кнопкой — снять. Чтобы открыть ярус ниже, вложи в ветку нужное число очков.
        Навыки действуют только в бою с деревом. У врага — случайное дерево на столько же очков.</div></div>
      <div class="tree-ctl">
        <label>Очков для пробы: <b id="pts-v">${_}</b><input type="range" id="pts" min="0" max="42" value="${_}"></label>
        <div>Осталось: <b class="${t?`left`:``}">${t}</b></div>
        <label>Дерево врага: <select id="bot">${[`mix`,`war`,`guard`,`trick`].map(e=>`<option value="${e}"${p===e?` selected`:``}>${e===`mix`?`вперемешку`:f[e].name}</option>`).join(``)}</select></label>
        <button id="reset">Сбросить</button>
        <a class="primary btn-go" href="index.html?tree=1">⚔️ В бой с деревом</a>
      </div>
    </div>
    <div class="tree-cols">${[`war`,`guard`,`trick`].map(e=>{let t=[1,2,3,4].map(t=>{let n=c.filter(n=>n.branch===e&&n.tier===t).map(e=>{let t=r(g,e.id),n=s(g,e.id,_),i=!t&&n&&n.startsWith(`нужно`);return`<button class="tn${t?` on`:``}${t===e.max?` max`:``}${i?` locked`:``}" data-id="${e.id}" title="${e.name}: ${e.text(Math.max(1,t))}${n&&n!==`максимум`?`\n(${n})`:``}">
          <span class="ti">${i?`🔒`:e.icon}</span>
          <span class="tb"><b>${e.name}</b>${e.active?` <i class="ta">актив</i>`:``}${e.cell?` <i class="ta">клетка</i>`:``}<br><small>${e.text(Math.max(1,t))}</small></span>
          <span class="tr">${t}/${e.max}</span></button>`}).join(``);return`<div class="tier"><div class="tt">${y[t]}${o[t]?` · от ${o[t]} очк.`:``}</div>${n}</div>`}).join(``);return`<div class="tcol tcol-${e}"><h3>${f[e].icon} ${f[e].name} <span class="muted">${u(g,e)}</span></h3><div class="muted tdesc">${f[e].text}</div>${t}</div>`}).join(``)}</div>
    <div class="panel muted tree-cells"><b>Особые клетки</b> открываются навыками «Клетка …» и стоят на твоей половине поля:
      ${Object.values(l).map(e=>`${e.icon} ${e.name} — ${e.row===`front`?`передний`:`задний`} ряд, ${e.slot+1}-я клетка слева`).join(` · `)}.
      В бою они подсвечены золотом. Клетки врага тоже видны.</div>`,v.querySelectorAll(`.tn`).forEach(e=>{let t=e.dataset.id;e.onclick=()=>{s(g,t,_)||(g[t]=r(g,t)+1,x())},e.oncontextmenu=e=>{e.preventDefault(),h(g,t)&&(g[t]--,g[t]||delete g[t],x())}});let m=v.querySelector(`#pts`);m.oninput=()=>{v.querySelector(`#pts-v`).textContent=m.value},m.onchange=()=>{_=Number(m.value),i(_),x()},v.querySelector(`#bot`).onchange=e=>{n(e.target.value)},v.querySelector(`#reset`).onclick=()=>{g={},x()}}x();