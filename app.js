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
for(const [id,label] of [['trip','行程'],['map','地圖'],['food','美食'],['gifts','手信'],['plan','已儲存']]){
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
const appbar=el('header','appbar');const brand=el('div');brand.append(el('small',null,'TRIP POCKET'),el('br'),el('strong',null,'台北旅行手帳'));appbar.append(brand,el('span','appbadge','2026 · 12/05–08'));
const icons={trip:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h4"/>',map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15"/>',food:'<path d="M4 3v5a3 3 0 0 0 6 0V3m-3 0v18m13-2V3c-3 1-5 4-5 8h5"/>',gifts:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8m-7-4v12m0-12C6 8 5 5 7 4c2-1 4 1 5 4 1-3 3-5 5-4 2 1 1 4-5 4"/>',plan:'<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"/>'};
const nav=el('nav','bottomnav');nav.setAttribute('aria-label','App 主頁籤');
const tabs={};
for(const [id,label] of [['trip','行程'],['map','地圖'],['food','美食'],['gifts','手信'],['plan','已儲存']]){
 const x=a(label,'#'+id,'');x.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+icons[id]+'</svg><span>'+label+'</span>';nav.append(x);tabs[id]=x;
}
hero.hidden=true;priorNav.hidden=true;app.before(appbar);app.replaceChildren(...Object.values(screens));document.body.append(nav);
screens.trip.append(cover,strip,...days);
screens.gifts.append(gifts);screens.plan.append(plan);
const detail=el('details');detail.append(el('summary',null,'出門備忘、離線同相片來源'),notes,photos);screens.plan.append(detail);
const dayButtons=days.map((_,i)=>{const b=button('',()=>{if(location.hash!=='#day'+(i+1)) location.hash='day'+(i+1);},'');b.append(el('b',null,'12/'+['05','06','07','08'][i]),el('span',null,dayLabels[i]));strip.append(b);return b;});
const picker=slot.map((g,i)=>{const shell=el('div','route-picker-box');const title=el('p','subtle','同一時段 · 3 揀 1');shell.append(title,g);const line=find('.live-route-card',days[i]);days[i].insertBefore(shell,find('ol',days[i]));return shell;});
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
 if(id==='trip'){lastDay=day;days.forEach((d,i)=>{d.hidden=i!==day;dayButtons[i].setAttribute('aria-pressed',String(i===day));});cover.hidden=day!==0;}
 if(id==='map') requestAnimationFrame(()=>renderMap(/^map-/.test(h)));
 if(currentView!==id||/^day/.test(h))window.scrollTo(0,0);currentView=id;
}
renderFood();route();window.addEventListener('hashchange',route);
window.addEventListener('leaflet-ready',()=>{if(currentView==='map')renderMap(location.hash.startsWith('#map-'));});
})();
