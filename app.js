(()=>{
'use strict';
const el=(t,cls,txt)=>{const n=document.createElement(t);if(cls)n.className=cls;if(txt)n.textContent=txt;return n;};
const find=(s,root=document)=>root.querySelector(s);
const all=(s,root=document)=>[...root.querySelectorAll(s)];
const base='https://www.google.com/maps/';
const search=q=>base+'search/?api=1&query='+encodeURIComponent(q);
const directions=(a,b,m)=>base+'dir/?api=1&origin='+encodeURIComponent(a)+'&destination='+encodeURIComponent(b)+'&travelmode='+m;
function a(label,href,cls='appaction'){const n=el('a',cls,label);n.href=href;if(href.startsWith('https:')){n.target='_blank';n.rel='noopener';}return n;}
function button(label,fn,cls='appaction'){const b=el('button',cls,label);b.type='button';b.addEventListener('click',fn);return b;}
const app=find('#content');const hero=find('#oldhero');const priorNav=find('.nav');
const screens={};
for(const [id,label] of [['trip','行程'],['map','地圖'],['food','美食'],['browse','逛街'],['gifts','手信'],['plan','已儲存']]){
  const s=el('section','appscreen');s.id='view-'+id;s.setAttribute('aria-label',label);screens[id]=s;
}
const originalFood=find('#food');const gifts=find('#gifts');
const days=[1,2,3,4].map(i=>find('#day'+i));
const slot=[0,1,2].map(i=>find('#choose-'+i));
const plan=find('#myplan');const photos=find('#photo-notes');const notes=find('.notes');
const dayLabels=['抵埗','逛街','文創','返程'];
const strip=el('div','daystrip');strip.setAttribute('aria-label','選擇日期');
const cover=el('div','apphero');const img=el('img');img.src='./sky.jpg';img.alt='台北信義天際線實景';
const ht=el('div','herotext');ht.append(el('small',null,'TAIPEI  •  05–08 DEC'),el('h1',null,'台北四日'),el('p',null,'今日點去、去邊食，一撳就睇到。'));cover.append(img,ht);
const appbar=el('header','appbar');const brand=el('div');brand.className='appbrand';const monogram=el('span','brand-mark','北');monogram.setAttribute('aria-hidden','true');brand.append(monogram,el('strong',null,'台北旅行手帳'));appbar.append(brand,el('span','appbadge','12.05 – 12.08'));
const icons={trip:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h4"/>',map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15"/>',food:'<path d="M4 3v5a3 3 0 0 0 6 0V3m-3 0v18m13-2V3c-3 1-5 4-5 8h5"/>',browse:'<path d="M3 10h18l-2-6H5zM5 10v10h14V10m-9 10v-6h4v6"/>',gifts:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8m-7-4v12m0-12C6 8 5 5 7 4c2-1 4 1 5 4 1-3 3-5 5-4 2 1 1 4-5 4"/>',plan:'<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"/>'};
const nav=el('nav','bottomnav');nav.setAttribute('aria-label','App 主頁籤');
const tabs={};
for(const [id,label] of [['trip','行程'],['map','地圖'],['food','美食'],['browse','逛街'],['gifts','手信'],['plan','已儲存']]){
 const x=a(label,'#'+id,'');x.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+icons[id]+'</svg><span>'+label+'</span>';nav.append(x);tabs[id]=x;
}
hero.hidden=true;priorNav.hidden=true;app.before(appbar);app.replaceChildren(...Object.values(screens));document.body.append(nav);
screens.trip.append(strip,...days);
screens.gifts.append(gifts);screens.plan.append(plan);
const detail=el('details');detail.append(el('summary',null,'出門備忘、離線同相片來源'),notes,photos);screens.plan.append(detail);
const safeStore='taipei-right-status-clearance-v1';
let manualClearance=false;try{manualClearance=localStorage.getItem(safeStore)==='1';}catch{}
function setRightSafe(){document.documentElement.dataset.rightSpace=String(manualClearance);}
setRightSafe();
const safeControls=el('section','safe-controls');safeControls.append(el('strong',null,'顯示與安全邊位'));
const rc=el('label');const cb=el('input');cb.type='checkbox';cb.checked=manualClearance;
rc.append(cb,document.createTextNode('右側狀態列／浮掣預留位'));safeControls.append(rc,el('p',null,'預設跟手機回報嘅安全範圍。如果 App 內置瀏覽器右邊仲掩住內容，先開呢個選項。設定只留喺呢部機。'));
cb.addEventListener('change',()=>{manualClearance=cb.checked;setRightSafe();try{localStorage.setItem(safeStore,cb.checked?'1':'0');}catch{}});
detail.before(safeControls);
if(window.top!==window.self){
 const params=new URLSearchParams(location.search);if(params.get('layoutTest')==='1')for(const side of ['l','r','t','b']){
  const raw=Number(params.get(side));if(Number.isInteger(raw)&&raw>=0&&raw<=100)document.documentElement.style.setProperty('--test-'+side,raw+'px');
 }
}

const dayButtons=days.map((_,i)=>{const b=button('',()=>{if(location.hash!=='#day'+(i+1)) location.hash='day'+(i+1);},'');b.append(el('b',null,['六 05','日 06','一 07','二 08'][i]),el('span',null,dayLabels[i]));strip.append(b);return b;});
const picker=slot.map((g,i)=>{const shell=el('div','route-picker-box');const title=el('p','subtle','同時段，想點玩？');const pv=el('div','route-preview');pv.setAttribute('aria-live','polite');shell.append(title,g,pv);const line=find('.live-route-card',days[i]);days[i].insertBefore(shell,find('.feature',days[i])||find('ol',days[i]));return shell;});
const flow=[
 [[['walk','永樂市場','步行'],['walk','迪化街','老街'],['walk','寧夏夜市','晚餐']],[['red','中山','R11／G14 · 1號出口'],['walk','誠品南西','由站口步行'],['walk','赤峰街','小店'],['walk','心中山','散步']],[['red','台北101／世貿','R03 · 4號出口'],['walk','101 B1','入商場'],['walk','香堤大道','經微風南山、威秀']]],
 [[['red','中山上車','R11 · 往象山'],['red','101／世貿落車','R03 · 4號出口'],['walk','101 B1','小籠包／手信'],['walk','香堤大道','經微風南山、威秀']],[['walk','誠品南西','中山 1號出口'],['walk','赤峰街','小店'],['walk','雙連','地面或地下街']],[['red','中山上車','R11 · 往象山'],['transfer','台北車站轉藍線','BL12 · 往南港展覽館'],['blue','國父紀念館落車','BL17 · 5號出口'],['walk','松菸園區','再行去誠品']]],
 [[['green','北門上車','G13 · 往新店／台電大樓'],['transfer','西門轉藍線','BL11 · 往南港展覽館'],['blue','忠孝新生落車','BL14 · 1號出口'],['walk','華山 → 三創','步行'],['blue','忠孝新生 → 西門','往頂埔／亞東醫院 · 西門6號出口']],[['green','北門上車','G13 · 往新店／台電大樓'],['transfer','西門轉藍線','BL11 · 往南港展覽館'],['blue','國父紀念館落車','BL17 · 5號出口'],['walk','松菸 → 誠品 → 大巨蛋','步行']],[['green','北門上車','G13 · 往新店／台電大樓'],['transfer','西門轉藍線','BL11 · 往頂埔／亞東醫院'],['blue','龍山寺落車','BL10 · 1號出口'],['walk','龍山寺 → 剝皮寮 → 西門','步行']]],
];
function chips(seq){const row=el('div','route-brief');row.setAttribute('aria-label','行程步驟');seq.forEach(([kind,station,note],i)=>{if(i)row.append(el('span','route-arrow','›'));const c=el('span','route-chip');c.dataset.kind=kind;c.append(el('span',null,station),el('small',null,note));row.append(c);});return row;}
function setFlow(i){const g=slot[i];const key=find('[aria-pressed=true]',g)?.dataset.option;const line=find('.live-route-card',days[i]);if(!key||!line)return;
 find('.route-brief',line)?.remove();
 const previous=find('.route-blurb',line);
 const old=find('h3',line)?.nextElementSibling;
 if(!previous&&old?.tagName==='P'){const d=el('details','route-blurb');d.append(el('summary',null,'睇玩法同營業提醒'),old.cloneNode(true));old.replaceWith(d);}
 find('h3',line)?.after(chips(flow[i][Number(key.slice(-1))]));
 find('.choose',line)?.remove();
}
slot.forEach((g,i)=>{g.addEventListener('click',e=>{if(e.target.closest('[data-option]'))slot.forEach((_,j)=>setFlow(j));});setFlow(i);});
plan.addEventListener('click',e=>{if(e.target.closest('[id^=done-]'))slot.forEach((_,j)=>setFlow(j));});
find('.card',find('ol',days[0])).append(chips([['air','桃園機場上車','A12／A13'],['air','紫色直達車','約 35–39 分鐘'],['air','A1 台北車站落車','B1 的士站']]));
all('.card',find('ol',days[3])).at(-1).append(chips([['air','A1 台北上車','紫色直達車'],['air','A12／A13 落車','按電子機票航廈']]));
const sourceCommons='https://commons.wikimedia.org/wiki/File:';
const rows=[
 {id:'rice',name:'林合發油飯',area:'大稻埕',dish:'油飯・滷蛋・雞腿',street:'迪化街一段21號 · 永樂市場1樓',station:'beimen',pos:[25.05505,121.51050],geo:'市場位置，店在1樓',hours:'早餐先去，售完即收；週一休',image:'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Food_%E5%BD%8C%E6%9C%88%E6%B2%B9%E9%A3%AF%2C_%E6%9E%97%E5%90%88%E7%99%BC%E6%B2%B9%E9%A3%AF%2C_%E5%8F%B0%E5%8C%97_%2815221232932%29.jpg/330px-Food_%E5%BD%8C%E6%9C%88%E6%B2%B9%E9%A3%AF%2C_%E6%9E%97%E5%90%88%E7%99%BC%E6%B2%B9%E9%A3%AF%2C_%E5%8F%B0%E5%8C%97_%2815221232932%29.jpg',photo:'彌月油飯 · bryan... · CC BY-SA 2.0',photoLink:sourceCommons+'Food_%E5%BD%8C%E6%9C%88%E6%B2%B9%E9%A3%AF,_林合發油飯,_台北_(15221232932).jpg',source:'https://www.fda.gov.tw/tc/includes/GetFile.ashx?id=t398468#page=1'},
 {id:'oyster',name:'圓環邊蚵仔煎',area:'寧夏',dish:'蚵仔煎・夜市小食',street:'寧夏路46號',station:'shuanglian',pos:[25.0564052,121.515281],geo:'店舖',hours:'安排夜晚；排隊長可轉其他攤',image:'https://upload.wikimedia.org/wikipedia/commons/f/f3/%E5%AF%A7%E5%A4%8F%E5%A4%9C%E5%B8%82%E8%9A%B5%E4%BB%94%E7%85%8E%E9%81%A0%E8%BF%91%E9%A6%B3%E5%90%8D-%E5%AF%A7%E5%A4%8F%E8%B7%AF46%E3%80%8156%E3%80%8166%E8%99%9F_-_panoramio.jpg',photo:'寧夏蚵仔煎舊照 · 臺北市大同區公所 · CC BY 3.0',photoLink:sourceCommons+'寧夏夜市蚵仔煎遠近馳名-寧夏路46、56、66號_-_panoramio.jpg',source:'https://guide.michelin.com/tw/zh_TW/taipei-region/taipei/restaurant/yuan-huan-pien-oyster-egg-omelette'},
 {id:'noodle',name:'賣麵炎仔',area:'大稻埕',dish:'乾麵・紅燒肉・黑白切',street:'安西街106號 · 金泉小吃店',station:'daqiaotou',pos:[25.061093,121.509819],geo:'店舖',hours:'安排早餐；太多人可轉大稻埕早市',image:'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Food_%E8%B3%A3%E9%BA%B5%E7%82%8E%E4%BB%94%2C_%E9%87%91%E6%B3%89%E5%B0%8F%E5%90%83%E5%BA%97%2C_%E5%8F%B0%E5%8C%97_%2816228557408%29.jpg/330px-Food_%E8%B3%A3%E9%BA%B5%E7%82%8E%E4%BB%94%2C_%E9%87%91%E6%B3%89%E5%B0%8F%E5%90%83%E5%BA%97%2C_%E5%8F%B0%E5%8C%97_%2816228557408%29.jpg',photo:'賣麵炎仔實拍舊照 · bryan... · CC BY-SA 2.0',photoLink:sourceCommons+'Food_賣麵炎仔,_金泉小吃店,_台北_(16228557408).jpg',source:'https://guide.michelin.com/tw/en/article/dining-out/michelin-eateries-da-dao-cheng-neighborhood-guide-en'},
 {id:'beef',name:'老山東牛肉家常麵店',area:'西門',dish:'粗麵・牛筋可選',street:'西寧南路70號 · 萬年大樓B1',station:'ximen',pos:[25.043488,121.505978],geo:'商場位置，店在B1',hours:'落雨想坐低食，揀呢間',image:'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Yong_Kang_Beef_Noodle_1.jpg/330px-Yong_Kang_Beef_Noodle_1.jpg',photo:'台灣牛肉麵示意實拍（非老山東） · Minghong · CC BY-SA 4.0',photoLink:'https://commons.wikimedia.org/wiki/File:Yong_Kang_Beef_Noodle_1.jpg',source:'https://guide.michelin.com/tw/en/taipei-region/taipei/restaurant/lao-shan-dong-homemade-noodles'},
 {id:'dtf',name:'鼎泰豐101店',area:'信義',dish:'小籠包・排骨蛋炒飯',street:'市府路45號 · 台北101購物中心B1',station:'world',pos:[25.03366,121.56498],geo:'商場位置，店在B1',hours:'人多可轉101美食廣場',image:'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/2015-04-28_making_Xiaolongbao_at_a_Din_Tai_Fung_in_Taipei.jpg/330px-2015-04-28_making_Xiaolongbao_at_a_Din_Tai_Fung_in_Taipei.jpg',photo:'台北鼎泰豐製作小籠包（非101分店核實相） · Morgan Calliope · CC BY 2.0',photoLink:sourceCommons+'2015-04-28_making_Xiaolongbao_at_a_Din_Tai_Fung_in_Taipei.jpg',source:'https://www.dintaifung.com.tw/store.php'},
];
const stations={
 beimen:{n:'北門 G13',exit:'3號出口',p:[25.04986,121.51005]},
 shuanglian:{n:'雙連 R12',exit:'1號出口',p:[25.05785,121.52058]},
 daqiaotou:{n:'大橋頭 O12',exit:'1號出口',p:[25.06317,121.51264]},
 ximen:{n:'西門 BL11／G12',exit:'6號出口',p:[25.04212,121.50818]},
 world:{n:'台北101／世貿 R03',exit:'4號出口',p:[25.03312,121.56366]},
};
const title=(en,cn,desc)=>{const x=el('div','screen-title');x.append(el('small','subtle',en),el('h1',null,cn),el('p','subtle',desc));return x;};
const filters=['全部','大稻埕','寧夏','西門','信義'];
let map, layer, mapInit=false, currentSpot='rice', mapFilter='全部', foodFilter='全部', lastDay=0, currentView;
const mapCanvas=el('div','geomap');mapCanvas.id='food-map';mapCanvas.setAttribute('aria-label','餐廳與捷運互動地圖');
const mapFilters=el('div','filters');const mapBox=el('div','mapwrap');mapBox.append(mapCanvas);
const mapSheet=el('div','map-sheet');mapSheet.setAttribute('aria-live','polite');
const fallback=el('div','altmap');fallback.hidden=true;
mapBox.append(fallback);screens.map.append(title('EXPLORE / TAIPEI','食店地圖','★ 推介食店　▣ 附近捷運站'),mapFilters,mapBox,mapSheet,el('p','apptip','地圖藍點指車站大概位置；出口睇店卡。市場及商場用大樓位置，店舖樓層睇地址。'));
const foodFilters=el('div','filters');const foodList=el('div','restaurant-list');
screens.food.append(title('TAIPEI / FOOD','沿路搵食','按區揀，撳地圖睇店舖同最近站。'),foodFilters,foodList);
const other=el('details');other.append(el('summary',null,'更多夜市小食同正餐備選'),originalFood);screens.food.append(other);
const pinNote=r=>{const s=stations[r.station];return s.n+' · '+s.exit;};
function openMap(id){currentSpot=id;mapFilter='全部';if(location.hash!=='#map-'+id)location.hash='map-'+id;else{renderMap(true);}}
function tileBar(container,get,set){container.replaceChildren(...filters.map(f=>{const b=button(f,()=>set(f),'');b.setAttribute('aria-pressed',String(f===get()));return b;}));}
function renderFood(){tileBar(foodFilters,()=>foodFilter,v=>{foodFilter=v;renderFood();});foodList.replaceChildren();
 rows.filter(r=>foodFilter==='全部'||foodFilter===r.area).forEach(r=>{
  const card=el('article','eat-card');const fig=el('figure');if(r.image){const im=el('img');im.src=r.image;im.alt=r.photo.split(' · ')[0];im.loading='lazy';im.addEventListener('error',()=>{im.hidden=true;});fig.append(im);}
  const cap=el('figcaption','photo-credit');if(r.photoLink){cap.append(a(r.photo+' · 顯示或裁切',r.photoLink,''));const m=r.photo.match(/CC BY(-SA)? ([\d.]+)/);if(m)cap.append(document.createTextNode(' · '),a('授權', 'https://creativecommons.org/licenses/'+(m[1]?'by-sa':'by')+'/'+m[2]+'/', ''));}fig.append(cap);
  const d=el('div','eat-content');d.append(el('span','pill',r.area),el('h2',null,r.name),el('p',null,r.dish),el('p','geo-label',r.street),el('span','pill',pinNote(r)),el('p','geo-label',r.hours));
  const actions=el('div','actions');actions.append(button('★ 地圖定位',()=>openMap(r.id),'appaction primary'),a('來源 ↗',r.source));d.append(actions);card.append(fig,d);foodList.append(card);
 });}
function showFood(r){currentSpot=r.id;mapSheet.replaceChildren(el('span','pill',r.area+' · '+r.geo),el('h2',null,r.name),el('p',null,r.street),el('p',null,'▣ '+pinNote(r)),el('p',null,r.dish));
 const s=stations[r.station], links=el('div','actions');links.append(a('由捷運出口步行 ↗',directions('捷運'+s.n.split(' ')[0]+s.exit+' 台北',r.name+' '+r.street+' 台北','walking'),'appaction primary'),a('打開店舖地圖 ↗',search(r.name+' '+r.street+' 台北')),a('店舖資料 ↗',r.source));mapSheet.append(links);
}
function renderMap(focus=false){const subset=rows.filter(r=>mapFilter==='全部'||r.area===mapFilter);const selected=subset.find(r=>r.id===currentSpot)||subset[0];showFood(selected);tileBar(mapFilters,()=>mapFilter,v=>{mapFilter=v;renderMap();});
 if(!window.L){mapCanvas.hidden=true;fallback.hidden=false;
 const ss=[...new Set(subset.map(r=>r.station))].map(k=>stations[k]);
 const pp=[...subset.map(r=>r.pos),...ss.map(s=>s.p)];
 const [yy,xx]=[pp.map(p=>p[0]),pp.map(p=>p[1])];
 const plot=el('div','map-fallback-plot');plot.setAttribute('aria-label','店舖及地鐵位置簡圖');
 const mark=(n,p)=>{const scale=(v,arr)=>12+76*(v-Math.min(...arr))/Math.max(Math.max(...arr)-Math.min(...arr),.00016);n.style.left=scale(p[1],xx)+'%';n.style.top=(100-scale(p[0],yy))+'%';plot.append(n);};
 for(const s of ss){const n=el('span',null,'M');n.title=s.n+' · '+s.exit;mark(n,s.p);}
 for(const r of subset){const n=button('★',()=>showFood(r),'');n.setAttribute('aria-label',r.name);mark(n,r.pos);}
 fallback.replaceChildren(el('p',null,'街圖未載入，以下係位置簡圖，唔係街道路線。'),plot,...subset.map(r=>button('★ '+r.name,()=>showFood(r))));return;}
 fallback.hidden=true;mapCanvas.hidden=false;
 if(!mapInit){map=L.map(mapCanvas,{scrollWheelZoom:false}).setView([25.047,121.536],12);const osm=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'});osm.on('tileerror',()=>mapCanvas.dataset.tiles='有底圖圖片未載入');osm.addTo(map);layer=L.layerGroup().addTo(map);mapInit=true;}
 map.invalidateSize();layer.clearLayers();
 const point=r=>L.marker(r.pos,{title:r.name,alt:r.name,keyboard:true,icon:L.divIcon({html:'★',className:'map-star'+(r.id===selected.id?' selected':''),iconSize:[31,31]})}).addTo(layer);
 for(const r of subset)point(r).on('click',()=>renderSelected(r)).bindTooltip(r.name,{direction:'top',offset:[0,-10]});
 for(const id of new Set(subset.map(r=>r.station))){const s=stations[id];L.marker(s.p,{title:s.n,alt:s.n,icon:L.divIcon({html:'M',className:'map-station',iconSize:[23,23]})}).addTo(layer).bindTooltip(s.n+' · '+s.exit,{direction:'top',offset:[0,-9]});}
 function renderSelected(r){showFood(r);renderMap(true);}
 const pts=focus?[selected.pos,stations[selected.station].p]:subset.flatMap(r=>[r.pos,stations[r.station].p]);map.fitBounds(pts,{padding:[38,38],maxZoom:17});
}
function route(){let h=location.hash.slice(1);let id='trip',day=lastDay;if(/^day[1-4]$/.test(h)){day=Number(h.slice(-1))-1;}else if(h==='myplan'||h==='photo-notes')id='plan';else if(/^map-/.test(h)){id='map';currentSpot=h.slice(4);}else if(Object.hasOwn(screens,h))id=h;else if(/^choose-[012]$/.test(h))day=Number(h.slice(-1));
 for(const [k,s] of Object.entries(screens)){s.hidden=k!==id;if(k===id)tabs[k].setAttribute('aria-current','page');else tabs[k].removeAttribute('aria-current');}
 if(id==='trip'){lastDay=day;days.forEach((d,i)=>{d.hidden=i!==day;dayButtons[i].setAttribute('aria-pressed',String(i===day));});}
 if(dirSettings[id])dirSettings[id].render();if(id==='plan')refreshSaved();
 if(id==='map') requestAnimationFrame(()=>renderMap(/^map-/.test(h)));
 if(currentView!==id||/^day/.test(h)){window.scrollTo(0,0);requestAnimationFrame(()=>window.scrollTo(0,0));}currentView=id;
}
const booking={
 rice:['現場排隊外帶；唔係餐廳訂座','0225592888'],
 oyster:['現場排隊；未見官方訂位入口','0225580198'],
 noodle:['現場排隊；未見官方訂位入口','0225577087'],
 beef:['現場用餐；未見官方網上訂位','0223313588'],
 dtf:['101 店現場取號候位，唔好將電話當作有位','0281017799']
};
// 名、區、菜系、地址、推薦、到店方式、電話、官方或指南、訂位入口
const extraFood=[
 ['阜杭豆漿','華山','早餐','忠孝東路一段108號2樓 華山市場','厚燒餅夾蛋、鹹豆漿；善導寺站5號出口','現場排隊，週一唔作首選','0223922175','https://supertaste.tvbs.com.tw/food/357765'],
 ['金春發牛肉天水路總店','大稻埕','麵飯','天水路20號','咖喱炒牛肉麵、清燉牛肉湯；想坐低食可揀','網上未確認訂位，先致電問','0225589835','https://news.ustv.com.tw/food/shop/2528'],
 ['劉芋仔蛋黃芋餅','寧夏','夜市小食','寧夏路夜市091攤','蛋黃芋餅、香酥芋丸；售完就轉食其他攤','現場排隊外帶','0920091595','https://guide.michelin.com/tw/zh_TW/region/zhu-xia-ye-shi-_3903909/restaurants'],
 ['方家雞肉飯','寧夏','夜市小食','寧夏路夜市060攤','雞肉飯配小菜；適合分食','夜市現場；未核實有訂位','','https://www.travel.taipei/zh-tw/attraction/details/1560'],
 ['欣葉台菜南西店','中山','台菜','南京西路12號8樓 新光三越南西一館','煎豬肝、菜脯蛋；中山站附近聚餐','線上訂位／電話','0225236757','https://www.shinyeh.com.tw/content/zh/info/Contact.aspx','https://rsv.skm.com.tw/groups/skm-nanxi/companies/-Ksq_zKmqbP-1vmdhETc%3Ainline-live-shinyeh/restaurants/-KzRbeg2Cab2Cfwd7KV0/booking'],
 ['祥和蔬食鎮江店','華山','川式蔬食','鎮江街1巷1號','宮保素雞丁、三杯菇；善導寺附近','官方線上或電話訂位','0223570377','https://www.serenity.com.tw/pages/zhenjiang','https://www.serenity.com.tw/blogs/media/137318'],
 ['合掌村 華山店','華山','日式','忠孝東路一段108號1樓 華山市場','握壽司、生魚片丼；善導寺旁','以現場為主；電話可問取餐，不當作可訂座','0976181829','https://ifoodie.tw/restaurant/59bac4a32756dd5b884cfc1d'],
 ['阿宗麵線 西門店','西門','街頭小食','峨眉街8之1號','大腸麵線；快食一碗，唔啱想坐耐啲','現場排隊，不用訂位','0223888808','https://www.muzikhotel.com.tw/foods-detail.php?Key=3'],
 ['天天利美食坊','西門','麵飯','漢中街32巷1號','滷肉飯加半熟蛋、蚵仔煎','現場排隊；冇核實網上訂位','0223756299','https://supertaste.tvbs.com.tw/food/346543'],
 ['蜂大咖啡','西門','西式／咖啡','成都路42號','老咖啡室；想歇腳飲咖啡可揀','未核實可訂位，可先致電','0223316110','https://www.travel.taipei/file/34471/#page=53'],
 ['丰禾台味風格料理 台北南京東店','中山','台菜','南京東路二段146號2樓','芋頭排骨、台式家常菜；松江南京一帶','官網有訂位入口，亦可致電','0225076808','https://www.veggtable.com/store.php','https://www.veggtable.com/store.php'],
 ['The Chapter Café 誠品行旅','松菸','西式／咖啡','菸廠路98號1樓','早餐、下午茶同主食；行完展覽可以坐低','TableCheck 訂位；6 位以上先聯絡餐廳','0266262880','https://meet.eslite.com/tw/tc/catering/201803230002','https://www.tablecheck.com/zh-TW/the-chapter-cafe-eslite-hotel/reserve/landing'],
 ['eslite café 誠品生活松菸','松菸','西式／咖啡','菸廠路88號 誠品生活松菸','逛書店中途飲咖啡，落雨方便','官網未核實可訂位，電話問門市','0266365888','https://www.eslitehotel.com/eslite_cafe/'],
 ['興波咖啡 華山旗艦店','華山','西式／咖啡','忠孝東路二段27號','咖啡同甜點；想坐低前先問現場','預約方式未確認；出發前睇門市資料','0233221888','https://simplekaffa.com/journal/Simple-Kaffa-Flagship'],
 ['隨意鳥地方101觀景餐廳','信義','西式／咖啡','信義路五段7號85樓','義大利料理、景觀座；想睇景需提早問窗位','官方線上／電話，窗位不保證','0281010016','https://www.dt101.com.tw/','https://www.dt101.com.tw/pages/reservation-area'],
 ['台北晶華酒店 栢麗廳','中山','自助餐','中山北路二段39巷3號1樓','多國菜自助餐，適合口味唔一樣','酒店網站／電話，先核對餐期及價格','0277017711','https://www.regenttaipei.com/','https://inline.app/booking/-LXWqYF_gnT3pcl4GtZm%3Ainline-live-2a466/-LXWqYcxcDUEQ3edmULz?language=zh'],
];
// 名、區、類型、地址、買甚麼／玩法、官方或場地方
const giftDir=[
 ['微熱山丘 台北101店','信義','鳳梨酥','市府路45號B1','土鳳梨酸香、10 入官網 NT$550；庫存睇門市','https://www.sunnyhills.com.tw/'],
 ['六月初一 迪化店','大稻埕','蛋捲','迪化街一段1號','8結蛋捲；易分送，放行李頂防壓','https://www.june1.com.tw/'],
 ['林茂森茶行','大稻埕','茶與乾貨','重慶北路二段195號之3','試聞烏龍茶；買真空包方便帶走','https://www.linmaosen.com/'],
 ['佳德 蔥軋餅','松山','傳統糕點','南京東路五段88號 佳德糕餅','想買鹹甜點心，可同鳳梨酥一站買齊','https://www.chiate88.com.tw/console/'],
 ['李亭香','大稻埕','傳統糕點','迪化街一段309號','平西餅；問清保存日數同口味','https://smiletaiwan.cw.com.tw/article/8924'],
 ['滋養製菓','大稻埕','傳統糕點','迪化街一段247號','最中、銅鑼燒；新鮮大福先問保存及攜帶方式','https://smiletaiwan.cw.com.tw/article/8924'],
 ['台北犁記','中山','傳統糕點','長安東路二段67號','綠豆椪、太陽餅；問單件或禮盒','https://taipeileechi.com.tw/'],
 ['佳德糕餅','松山','鳳梨酥','南京東路五段88號','原味鳳梨酥、蔥軋餅；想少排隊可先問庫存','https://www.chiate88.com.tw/console/'],
 ['糖村 台北101店','信義','糖果','市府路45號B1','法式牛軋糖；辦公室分食可揀袋裝','https://www.sugar.com.tw/pages/taipei-101-store'],
];
const strollDir=[
 ['迪化街南段・永樂市場','大稻埕','老街','迪化街一段21號','布料、乾貨、茶葉；傍晚店舖開始收','https://www.travel.taipei/'],
 ['大稻埕碼頭','大稻埕','戶外','環河北路一段5號水門','睇河景日落，天雨轉返迪化街','https://www.travel.taipei/'],
 ['赤峰街・心中山','中山','老街','中山站 R11／G14 1號出口','獨立選物、咖啡同街拍；近雙連','https://www.travel.taipei/zh-tw/attraction/details/1588'],
 ['誠品生活南西','中山','商場','南京西路14號','書店、選物、美食；落雨首選','https://meet.eslite.com/store/201808020001'],
 ['寧夏夜市','寧夏','夜市','寧夏路南京西路至民生西路','夜晚食小食，唔使每檔都排','https://www.travel.taipei/zh-tw/attraction/details/1560'],
 ['台北101購物中心','信義','商場','市府路45號','B1 手信同美食；唔上觀景台都行到','https://www.taipei-101.com.tw/'],
 ['信義香堤大道・歐洲聖誕市集','信義','限定活動','松壽路與松高路一帶','旅行期間週日 12/6 係市集最後一日','https://www.aft.tw/european-winter-festival/'],
 ['華山1914','華山','文創','八德路一段1號','展覽同選物；中5B館有 Hello Kitty 快閃','https://www.huashan1914.com/'],
 ['三創生活園區','華山','商場','市民大道三段2號','科技、模型、動漫；由華山步行過去','https://www.syntrend.com.tw/'],
 ['松山文創園區','松菸','文創','光復南路133號','園區實景、誠品；STAYREAL 12/7 最尾一日','https://www.songshanculturalpark.org/'],
 ['誠品生活松菸','松菸','商場','菸廠路88號','設計選物、書店、咖啡；天雨備案','https://meet.eslite.com/'],
 ['遠東 Garden City 大巨蛋','松菸','商場','忠孝東路四段515號','新商場，可同松菸拼一條雨天路線；店舖按開幕進度','https://www.feg.com.tw/tw/news/news_detail.aspx?id=13401'],
 ['西門町・紅樓','西門','老街','成都路10號','潮店同街食；紅樓週一睇外觀','https://www.redhouse.taipei/'],
 ['龍山寺・剝皮寮外圍','西門','老街','龍山寺站 BL10 1號出口','廟宇同舊城街景；週一唔預展館開','https://www.travel.taipei/en/attraction/details/487/'],
];
const pickMeta=[
 [['少轉車','老街＋夜市','大稻埕'],['小店多','中山選物＋咖啡','中山'],['早一日睇燈','101＋節日市集','信義']],
 [['限期活動','101＋歐洲聖誕市集','信義'],['少走路','中山選物＋地下街','中山'],['睇展','松菸展覽＋誠品','松菸']],
 [['文創＋潮店','華山＋西門町','華山'],['室內選物','松菸＋誠品＋大巨蛋','松菸'],['舊城散步','龍山寺＋剝皮寮＋西門','西門']],
];

const cats={rice:'早餐',oyster:'夜市小食',noodle:'麵飯',beef:'麵飯',dtf:'江浙點心'};
const candidates=[...rows.map(r=>({name:r.name,area:r.area,cat:cats[r.id],street:r.street,desc:r.dish+'｜'+pinNote(r)+'｜'+r.hours,mode:booking[r.id][0],tel:booking[r.id][1],source:r.source,pin:r.id,photo:r})),...extraFood.map(([name,area,cat,street,desc,mode,tel,source,reserve])=>({name,area,cat,street,desc,mode,tel,source,reserve}))];
const dishPhotos={"阜杭豆漿": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Doujiang_and_youtiao_Taipei.jpg/330px-Doujiang_and_youtiao_Taipei.jpg", "阜杭豆漿同油條 · KQuhen · CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Doujiang_and_youtiao_Taipei.jpg"], "鼎泰豐101店": ["https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Steamed_xiaolongbao_served_in_a_traditional_Chinese_steaming_basket_at_a_Din_Tai_Fung_restaurant_in_Taipei_20090321.jpg/330px-Steamed_xiaolongbao_served_in_a_traditional_Chinese_steaming_basket_at_a_Din_Tai_Fung_restaurant_in_Taipei_20090321.jpg", "鼎泰豐小籠包（拍攝分店未核實） · Banzai Hiroaki · CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Steamed_xiaolongbao_served_in_a_traditional_Chinese_steaming_basket_at_a_Din_Tai_Fung_restaurant_in_Taipei_20090321.jpg"]};
for(const r of candidates){const d=dishPhotos[r.name];if(d)r.photo={image:d[0],photo:d[1],photoLink:d[2]};if(r.name==="圓環邊蚵仔煎")delete r.photo;}
candidates.sort((a,b)=>Boolean(b.photo)-Boolean(a.photo));
const transform=(entries)=>entries.map(([name,area,cat,street,desc,source])=>({name,area,cat,street,desc,source}));
let bookmarked={};const favKey='taipei-directory-favs-v1';
try{bookmarked=JSON.parse(localStorage.getItem(favKey)||'{}')||{};}catch{}
const sbox=el('div','appscreen-list');const favEmpty=el('p','apptip','餐廳、手信同逛街點都可以撳「收藏」，之後喺呢度搵返。');
screens.plan.append(title('SAVED PLACES','我收藏嘅地點','餐廳・手信・逛街'),sbox);
const dirSettings={};
function call(r){if(!r.tel)return null;return a('致電 '+r.tel,'tel:+886'+r.tel.replace(/^0/,''));}
function cardFor(r,kind,mini=false){
 const card=el('article','poi-card');const body=el('div','poi-body');const p=el('div','pills');p.append(el('span','pill',r.area),el('span','pill',r.cat));
 body.append(p,el('h2',null,r.name),el('p','geo-label',r.street),el('p',null,r.desc));
 if(r.mode){const status=el('p','booking-note');status.append(el('strong',null,'訂位 '),document.createTextNode(r.mode));body.append(status);}
 const quick=el('div','actions');quick.append(a('Google Maps ↗',search('台北 '+r.name+' '+r.street),'appaction primary'));
 if(r.pin)quick.append(button('★ App 地圖',()=>openMap(r.pin)));
 if(r.reserve)quick.append(a('網上訂位 ↗',r.reserve,'appaction'));
 const tel=call(r);if(tel)quick.append(tel);
 if(r.source)quick.append(a('店舖／官方資料 ↗',r.source));
 const key=kind+':'+r.name;
 const fav=button(bookmarked[key]?'★ 已收藏':'☆ 收藏',()=>{
  if(bookmarked[key])delete bookmarked[key];else bookmarked[key]={kind,name:r.name};
  try{localStorage.setItem(favKey,JSON.stringify(bookmarked));}catch{}
  refreshSaved();
  fav.textContent=bookmarked[key]?'★ 已收藏':'☆ 收藏';fav.setAttribute('aria-pressed',String(Boolean(bookmarked[key])));
 });
 fav.setAttribute('aria-pressed',String(Boolean(bookmarked[key])));quick.append(fav);body.append(quick);
 if(r.photo&&!mini){const f=el('figure');const im=el('img');im.src=r.photo.image;im.loading='lazy';im.alt=r.photo.photo.split(' · ')[0];im.addEventListener('error',()=>{im.hidden=true;});const cap=el('figcaption','photo-credit');
  cap.append(a(r.photo.photo,r.photo.photoLink,''));const m=r.photo.photo.match(/CC BY(-SA)? ([\d.]+)/);if(m)cap.append(document.createTextNode(' · '),a('授權','https://creativecommons.org/licenses/'+(m[1]?'by-sa':'by')+'/'+m[2]+'/',''));f.append(im,cap);card.append(f);
 }
 card.append(body);return card;
}
const db={food:candidates,gifts:transform(giftDir),browse:transform(strollDir)};
function refreshSaved(){
 sbox.replaceChildren();for(const [kind,entries] of Object.entries(db))for(const r of entries){if(bookmarked[kind+':'+r.name])sbox.append(cardFor(r,kind,true));}
 if(!sbox.childElementCount)sbox.append(favEmpty);
}
function initDir(kind,name,en,sub){
 const screen=screens[kind], entries=db[kind];const old=[...screen.children];screen.replaceChildren(title(en,name,sub));
 const controls=el('div','dir-controls');const q=el('input','dirsearch');q.type='search';q.placeholder='搜尋店名、區域或招牌';q.setAttribute('aria-label','搜尋'+name);
 const district=el('select','dirselect');district.setAttribute('aria-label','按區域篩選');
 const category=el('select','dirselect');category.setAttribute('aria-label','按類型篩選');
 for(const [sel,field,label] of [[district,'area','所有區域'],[category,'cat','所有類型']]){
  const o=el('option',null,label);o.value='';sel.append(o);
  [...new Set(entries.map(r=>r[field]))].forEach(n=>{const opt=el('option',null,n);opt.value=n;sel.append(opt);});
 }
 const count=el('p','apptip');count.setAttribute('role','status');const list=el('div','appscreen-list');
 controls.append(q,district,category);screen.append(controls,count,list);
 function render(){const keyword=q.value.trim().toLowerCase();const results=entries.filter(r=>(!district.value||r.area===district.value)&&(!category.value||r.cat===category.value)&&Object.values(r).filter(x=>typeof x==='string').join(' ').toLowerCase().includes(keyword));count.textContent=results.length+' / '+entries.length+' 個選擇';list.replaceChildren(...results.map(r=>cardFor(r,kind)));if(!results.length)list.append(el('p','apptip','冇符合嘅地點，試吓清除篩選。'));}
 q.addEventListener('input',render);district.addEventListener('change',render);category.addEventListener('change',render);
 if(kind==='gifts'){const d=el('details');d.append(el('summary',null,'打開已買打勾清單'),...old);screen.append(d);}
 dirSettings[kind]={viaArea:(area)=>{district.value=[...district.options].some(o=>o.value===area)?area:'';category.value='';q.value='';render();},render};render();
}
initDir('food','美食目錄','TAIPEI / FOOD','可以用區域、菜系同關鍵字搵。冇核實嘅訂位方式唔當作可以訂。');
initDir('gifts','台北手信','TAIPEI / GIFTS','分區比較糕餅、茶、糖果同蛋捲。庫存以門市為準。');
initDir('browse','逛街熱點','TAIPEI / EXPLORE','老街、夜市、室內商場、文創同限定活動。');
refreshSaved();
function applyBranchLink(kind,area){dirSettings[kind]?.viaArea(area);if(location.hash!=='#'+kind)location.hash=kind;}
const way=[
 [[['永樂市場','由市場外圍開始。夜晚商戶收舖，可以直接去第三站。','永樂市場 台北','walking'],['霞海城隍廟','沿迪化街向南走，廟喺永樂市場附近。','台北霞海城隍廟','walking'],['寧夏夜市','唔想再轉車，就喺夜市分食。','寧夏夜市','walking']],
 [['中山站','行去 R11／G14 1號出口；想避雨先入誠品。','中山站 1號出口 台北','transit'],['誠品南西','書店、選物同洗手間都喺商場。','誠品生活南西','walking'],['赤峰街','由誠品行過去，留時間慢逛小店。','赤峰街 台北','walking'],['心中山','想繼續行可以沿線形公園行向雙連。','心中山線形公園','walking']],
 [['101／世貿站','搭紅線往象山，R03 4號出口連商場。','台北101世貿站4號出口','transit'],['101 B1','先食飯或買手信；鼎泰豐多人就轉美食廣場。','台北101購物中心','walking'],['香堤大道','經微風南山同威秀去市集，唔使再搭車。','信義香堤大道廣場','walking']]],
 [[['101／世貿站','由中山 R11 搭紅線往象山，R03 4號出口落。','台北101世貿站4號出口','transit'],['101 B1','補手信或者食點心；排隊太耐就轉美食廣場。','台北101購物中心','walking'],['香堤大道','12/6 係歐洲聖誕市集最後一日；經微風南山、威秀。','信義香堤大道廣場','walking']],
 [['誠品南西','落雨留室內，唔使硬行赤峰街。','誠品生活南西','walking'],['赤峰街','行小店同咖啡，逛夠可以縮短行程。','赤峰街 台北','walking'],['雙連站','沿心中山向北；落雨走地下街。','雙連站 台北','walking']],
 [['國父紀念館站','中山搭紅線到台北車站，轉藍線往南港展覽館；BL17 5號出口。','國父紀念館站5號出口 台北','transit'],['松山文創園區','STAYREAL 展 11:00–20:00，12/7 最後一日。','松山文創園區 藝境空間','walking'],['誠品生活松菸','想坐低或者避雨，下一步入誠品。','誠品生活松菸','walking']]],
 [[['忠孝新生站','由北門 G13 往新店／台電大樓，西門轉藍線往南港展覽館，BL14 1號出口。','忠孝新生站1號出口','transit'],['華山1914','由站口步行；Hello Kitty 快閃 11:00 開，免費，預約或現場排。','華山1914文化創意產業園區','walking'],['三創生活園區','由華山步行過去，模型、動漫同科技。','三創生活園區','walking'],['西門町','返忠孝新生搭藍線往頂埔／亞東醫院，西門6號出口。紅樓週一只睇外觀。','西門町徒步區','transit']],
 [['國父紀念館站','北門搭綠線到西門，轉藍線往南港展覽館；BL17 5號出口。','國父紀念館站5號出口 台北','transit'],['松菸園區','STAYREAL 免費展 11:00 開，12/7 最後一日。','松山文創園區 藝境空間','walking'],['誠品生活松菸','落雨留室內逛書店同選物。','誠品生活松菸','walking'],['遠東 Garden City','由松菸步行過去；新商場，店舖按開幕進度。','台北大巨蛋 遠東 Garden City','walking']],
 [['龍山寺站','北門搭綠線到西門，轉藍線往頂埔／亞東醫院；BL10 1號出口。','龍山寺站1號出口','transit'],['艋舺龍山寺','先睇廟宇，想坐低可以去附近食小食。','艋舺龍山寺','walking'],['剝皮寮外圍','週一唔預展館開放，睇外圍先。','剝皮寮歷史街區','walking'],['西門町','想少行可由龍山寺搭藍線一站到西門。','西門町徒步區','walking']]],
];
const stepKey='taipei-step-progress-v1';let stepState={};try{stepState=JSON.parse(localStorage.getItem(stepKey)||'{}')||{};}catch{}
function stepCard(i,n){
 const path=way[i][n],key=i+'-'+n, k=Math.min(path.length,Math.max(0,Number(stepState[key])||0)),done=k===path.length;
 const [name,tip,dest,mode]=path[Math.min(k,path.length-1)];
 const box=el('div','journey-card');box.setAttribute('aria-label','逐站模式');
 const status=el('div','journey-status');status.append(el('span','pill',done?'行程已走完':'下一站　'+String(k+1).padStart(2,'0')),el('span',null,k+'／'+path.length+' 站完成'));box.append(status);
 const bar=el('progress');bar.max=path.length;bar.value=k;bar.setAttribute('aria-label','已完成站數');box.append(bar);
 if(!done){box.append(el('h4',null,name),el('p',null,tip));}
 const actions=el('div','actions');
 function move(next){const previous=box.parentElement;stepState[key]=next;try{localStorage.setItem(stepKey,JSON.stringify(stepState));}catch{}if(previous){const updated=stepCard(i,n);box.replaceWith(updated);updated.tabIndex=-1;updated.focus({preventScroll:true});}}
 if(!done){
  let u=base+'dir/?api=1&destination='+encodeURIComponent(dest)+'&travelmode='+mode;
  if(k>0 && !(i===2&&n===2&&k===3))u=directions(path[k-1][2],dest,mode);
  actions.append(a((mode==='transit'?'搭車導航':'步行導航')+' ↗',u,'appaction primary'),button('到咗 ✓',()=>move(k+1)));
  if(k>0)actions.append(a('由現時位置 ↗',base+'dir/?api=1&destination='+encodeURIComponent(dest)+'&travelmode='+mode,'appaction journey-quiet'));
 }
 if(k>0)actions.append(button('退返上一站',()=>move(k-1),'appaction journey-quiet'));
 box.append(actions);
 const list=el('details','journey-details');list.append(el('summary',null,'睇晒 '+path.length+' 站'));const ol=el('ol','journey-list');
 path.forEach(([t,_,d],j)=>{const li=el('li',null,(j<k?'✓ ':'')+t);li.append(a('地圖 ↗',search(d),'appaction'));ol.append(li);});list.append(ol);box.append(list);return box;
}
const airportKey='taipei-airport-prefs';
let prefs={};try{prefs=JSON.parse(localStorage.getItem(airportKey)||'{}')||{};}catch{}
function remember(){try{localStorage.setItem(airportKey,JSON.stringify(prefs));}catch{}}
function airportCard(back=false){
 const kind=back?'return':'arrival',term=prefs[kind]===1?1:2;
 const n=el('section','airport-card');n.setAttribute('aria-label',back?'返機場流程':'落機後第一步');n.append(el('p','subtle',back?'返程 · 先睇電子機票':'抵埗 · 跟指示行'),el('h2',null,back?'由市區返桃園機場':'落機後點去台北'));
 const terminal=el('div','filters');[1,2].forEach(x=>{const b=button(x===1?'第一航廈 A12':'第二航廈 A13',()=>{prefs[kind]=x;remember();n.replaceWith(airportCard(back));},'');b.setAttribute('aria-pressed',String(term===x));terminal.append(b);});n.append(terminal,el('p','apptip','先核對電子機票航廈，撳啱嗰個再跟下面步驟。'));
 const p=el('div','airport-steps');const label=term===1?'A12 第一航廈':'A13 第二航廈';
 const route=back?[['到 A1 機捷站','搵紫色「機場捷運」標誌，唔係台鐵月台。'],['搭直達車往機場','上車前望月台電子牌：列車停 '+label+'。'],['到 '+label,'跟 Departures／出境 去航空公司櫃位。']]:[['過入境、攞行李','出到接機大堂後，跟 Airport MRT／機場捷運紫色標誌。'],['喺 '+label+' 上車','售票機買單程票或用悠遊卡；睇牌確認紫色直達車往 A1 台北車站。'],['到 A1 台北車站','拖住喼就跟 B1 計程車指示；畀司機睇住宿嘅中文地址。']];
 route.forEach(([t,tip],i)=>{const row=el('div','airport-line');row.append(el('span','airport-num',String(i+1)));const text=el('div');text.append(el('strong',null,t),el('p',null,tip));row.append(text);p.append(row);});n.append(p);
 if(back){const la=el('label','airport-time','輸入機票起飛時間');const timeInput=el('input');timeInput.type='time';timeInput.value=prefs.departure||'';la.append(timeInput);const out=el('p','airport-calc');out.setAttribute('aria-live','polite');
 const fmt=m=>String(Math.floor(((m+1440)%1440)/60)).padStart(2,'0')+':'+String((m+1440)%60).padStart(2,'0');
 function calc(){const [h,m]=timeInput.value.split(':').map(Number);const total=h*60+m;if(!timeInput.value||!Number.isFinite(total)){out.textContent='未輸入：建議起飛前約 4 小時由市區離開。';return;}
  const x=(d)=>(total-d<0?'前一晚 ':'')+fmt(total-d);
  out.textContent='建議 '+x(240)+' 由市區出發；如合資格用 A1 預辦登機，'+x(180)+' 前辦妥。實際航空公司截櫃以機票為準。';}
 timeInput.addEventListener('input',()=>{prefs.departure=timeInput.value;remember();calc();});n.append(la,out);calc();}
 const fallback=el('details');fallback.append(el('summary',null,back?'直達車未到／行李點處理？':'錯過直達車／夜到點算？'),el('p',null,back?'等車時間令你趕唔切：先到 A1 的士站問直接去你航廈。A1 預辦登機唔係必須；趕時間或唔合資格，直接去機場交行李。':'睇電子牌。普通車亦可往 A1，只係停站多啲；鐵路收車就問抵台大堂服務櫃位指去官方的士排隊處。'));n.append(fallback);
 const links=el('div','actions');let timetable=back?'timetable-A1':('dep-A'+(term===1?'12':'13'));
 links.append(a('A1 位置 ↗',search('桃園機捷 A1 台北車站'),'appaction primary'),a('官方班次 ↗','https://www.tymetro.com.tw/tymetro-new/tw/_pages/travel-guide/'+timetable));n.append(el('p','apptip','直達車約 35–39 分鐘 · NT$160／人 · 等車另計'),links);return n;
}
days[0].insertBefore(airportCard(),find('.route-picker-box',days[0]));
days[3].insertBefore(airportCard(true),find('ol',days[3]));
const scene={
 dihua:['./dihua.jpg','迪化街 · 大稻埕','Adam Jones','CC BY-SA 2.0','https://commons.wikimedia.org/wiki/File:Dihua_Street_Scene_-_Taipei_-_Taiwan_(33996548398).jpg','clay'],
 sky:['./sky.jpg','台北101 · 信義天際線','Jorge Cancela','CC BY 2.0','https://creativecommons.org/licenses/by/2.0/','plum'],
 hua:['./huashan.jpg','華山1914 · 夜景','Anas1712','CC BY 4.0','https://commons.wikimedia.org/wiki/File:Huashan_1914_Creative_Park_20230510_193426.jpg','ink'],
 zhong:['https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/%E4%B8%AD%E5%B1%B1%E6%8D%B7%E9%81%8B%E7%AB%99%E5%95%86%E5%9C%88_%2852441226310%29.jpg/960px-%E4%B8%AD%E5%B1%B1%E6%8D%B7%E9%81%8B%E7%AB%99%E5%95%86%E5%9C%88_%2852441226310%29.jpg','中山站商圈','迷惘的人生','CC BY-SA 2.0','https://commons.wikimedia.org/wiki/File:中山捷運站商圈_(52441226310).jpg','blue'],
 song:['https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Songshan_Cultural_and_Creative_Park_%E6%9D%BE%E5%B1%B1%E6%96%87%E5%89%B5%E5%9C%92%E5%8D%80_-_panoramio.jpg/960px-Songshan_Cultural_and_Creative_Park_%E6%9D%BE%E5%B1%B1%E6%96%87%E5%89%B5%E5%9C%92%E5%8D%80_-_panoramio.jpg','松山文創園區','lienyuan lee','CC BY 3.0','https://commons.wikimedia.org/wiki/File:Songshan_Cultural_and_Creative_Park_松山文創園區_-_panoramio.jpg','green'],
 xi:['https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Ximen%2C_Taipei_-_Ximen4856.jpg/960px-Ximen%2C_Taipei_-_Ximen4856.jpg','西門紅樓 · 夜景','lumoplank','CC0','https://commons.wikimedia.org/wiki/File:Ximen,_Taipei_-_Ximen4856.jpg','red'],
};
const sceneKeys=[['dihua','zhong','sky'],['sky','zhong','song'],['hua','song','xi']];
function photoHero(i,n,headline){
 const [url,label,credit,license,src,color]=scene[sceneKeys[i][n]];const o=el('figure','scene-hero');o.dataset.color=color;
 const img=el('img');img.alt=label;img.src=url;img.decoding='async';img.addEventListener('error',()=>{img.hidden=true;});o.append(img);
 const info=el('div','scene-copy');info.append(el('span','scene-badge',['星期六','星期日','星期一'][i]+' · 路線 '+['A','B','C'][n]),el('h3',null,headline),el('p',null,label+' · 實景'));o.append(info);
 const cap=el('figcaption','scene-credit');cap.append(a('相片：'+credit,src,''));const m=license.match(/CC BY(-SA)? ([\d.]+)/);if(m)cap.append(document.createTextNode(' · '),a(license,'https://creativecommons.org/licenses/'+(m[1]?'by-sa':'by')+'/'+m[2]+'/',''));o.append(cap);return o;
}
function styleTiles(){
 slot.forEach((group,i)=>all('[data-option]',group).forEach((b,n)=>{
   const labelText=b.textContent;const badge=el('span','tile-letter',['A','B','C'][n]);const name=el('span','tile-name',labelText.slice(2));b.replaceChildren(badge,name);
 }));
}
styleTiles();
const pretty={browse:{'迪化街南段・永樂市場':'dihua','赤峰街・心中山':'zhong','台北101購物中心':'sky','華山1914':'hua','松山文創園區':'song','西門町・紅樓':'xi'}};
for(const r of db.browse){const k=pretty.browse[r.name];if(!k)continue;const [url,title,credit,license,src]=scene[k];r.photo={image:url,photo:title+' · '+credit+' · '+license,photoLink:src};}
dirSettings.browse.render();

function preview(i,announce){
 const key=find('[aria-pressed=true]',slot[i])?.dataset.option;if(!key)return;
 const n=Number(key.slice(-1));const [tag,display,area]=pickMeta[i][n];const top=find('.route-preview',days[i]);
 const headline=photoHero(i,n,display);const badge=find('.scene-badge',headline);badge.textContent=['週六 17:30–20:30','週日 14:00–18:30','週一 10:00–16:00'][i]+'　·　'+tag;
 const marker=el('p','chosen-caption',(announce?'已切換至 ':'目前路線 ')+['A','B','C'][n]);marker.classList.add('sr-only');
 const nearby=el('div','route-nearby');nearby.append(el('p','subtle','附近有咩好去處？'));
 const links=el('div','actions');links.append(button('睇附近美食',()=>applyBranchLink('food',area)),button('睇同區逛街點',()=>applyBranchLink('browse',area)));nearby.append(links);
 top.replaceChildren(headline,marker,stepCard(i,n),nearby);
}
slot.forEach((g,i)=>{g.addEventListener('click',e=>{if(e.target.closest('[data-option]'))preview(i,true);});preview(i,false);});

// Keep the selected route prominent; the complete daily schedule stays one tap away.
for(const [i,day] of days.entries()){
 const title=find('.daytitle',day);title.classList.add('sr-only');
 const oldPhoto=find('.feature',day);if(oldPhoto)oldPhoto.classList.add('unused-feature');
 const timeline=find(':scope > ol',day);if(timeline){
  const fold=el('details','daily-details');fold.append(el('summary',null,i===3?'早餐、手信同返程備忘':'睇全日時間表'));timeline.before(fold);fold.append(timeline);
 }
}
route();window.addEventListener('hashchange',route);
window.addEventListener('leaflet-ready',()=>{if(currentView==='map')renderMap(location.hash.startsWith('#map-'));});
})();
