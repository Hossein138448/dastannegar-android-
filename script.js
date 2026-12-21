const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
const nav=$("#nav"),toast=$("#toast");
$("#menuToggle").addEventListener("click",()=>nav.classList.toggle("open"));
$$("nav a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
$("#year").textContent=new Date().getFullYear();
window.addEventListener("scroll",()=>{let h=document.documentElement;$("#progress").style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+"%"});
function notify(t){toast.textContent=t;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2600)}
const realmData={
 kingdom:["پادشاهی","سرزمین فرمانروایان، دژهای بلند و پیمان‌های فراموش‌شده. این‌جا روایت هویت و ماجراجویی لورنزو آغاز می‌شود.","♜"],
 persia:["ایران باستان","به جهان شاهنشاهی‌ها، کاخ‌های باشکوه، سنگ‌نگاره‌ها و میراث تمدنی کهن قدم بگذار.","𓃭"],
 legends:["سرزمین افسانه‌ها","خانه قهرمانان، دیوان، سیمرغ‌ها و روایت‌هایی که مرز میان خیال و اسطوره را محو می‌کنند.","✧"],
 library:["کتابخانه اسرار","گنجینه‌ای از دانسته‌ها، روایت‌ها، یادداشت‌ها و رازهایی که در لابه‌لای تاریخ پنهان شده‌اند.","▤"],
 gallery:["نگارخانه","تصویرهایی از سرزمین‌های دور، معماری کهن و چشم‌اندازهایی که از دل خیال جان گرفته‌اند.","❖"],
 sound:["تالار نوا","برای هر قلمرو، آوایی در نظر گرفته شده است؛ موسیقی را انتخاب کن و در فضای آن غرق شو.","♫"],
 unknown:["سرزمین ناشناخته","این بخش هنوز در مه پنهان است. شاید تو نخستین کسی باشی که راز آن را کشف می‌کند.","؟"]
};
$$(".realm-pin").forEach(btn=>btn.addEventListener("click",()=>{let d=realmData[btn.dataset.realm];$$(".realm-pin").forEach(x=>x.classList.remove("selected"));btn.classList.add("selected");$("#realmDetail").innerHTML=`<div class="detail-icon">${d[2]}</div><p class="kicker">قلمرو کشف‌شده</p><h3>${d[0]}</h3><p>${d[1]}</p><span class="detail-hint">یک گام دیگر در مسیر کشف جهان</span>`;award("map",15);}));
let activeFilter="همه";
function filterCodex(){let q=$("#codexSearch").value.trim().toLowerCase(),shown=0;$$(".codex-card").forEach(c=>{let ok=(activeFilter==="همه"||c.dataset.type===activeFilter)&&(!q||(c.dataset.search+" "+c.innerText).toLowerCase().includes(q));c.hidden=!ok;if(ok)shown++});$("#emptyState").hidden=shown>0}
$("#codexSearch").addEventListener("input",()=>{filterCodex();if($("#codexSearch").value.trim())award("codex",10)});
$$(".filter").forEach(b=>b.addEventListener("click",()=>{$$(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");activeFilter=b.dataset.filter;filterCodex()}));
const storyNodes={
 start:{title:"دروازه خاموش",text:"در دل کوهستانی فراموش‌شده، دروازه‌ای سنگی پس از هزار سال پدیدار شده است. سه نشانه بر آن می‌درخشد و صدایی از ژرفای تاریکی تو را فرامی‌خواند. کدام راه را انتخاب می‌کنی؟",choices:[["ورود به نیایشگاه ممنوعه","temple"],["دنبال کردن رد جنگجوی کهن","warrior"],["گشودن راز نشانه‌ها","secret"]]},
 temple:{title:"آتش زیر خاکستر",text:"در نیایشگاه، شعله‌ای آبی در میان ستون‌های شکسته می‌سوزد. نگهبان سنگی از خواب برخاسته و آزمونی پیش روی تو می‌گذارد: نیروی خود را نشان می‌دهی یا با خرد از آن عبور می‌کنی؟",choices:[["پذیرفتن آزمون نگهبان","trial"],["جست‌وجوی راهی پنهان","passage"]]},
 warrior:{title:"رد پای آخرین پهلوان",text:"رد پاها تو را به پلی بر فراز دره می‌رساند. جنگجویی نقاب‌دار در انتهای پل ایستاده و نامت را می‌داند. او نقشه‌ای به تو می‌دهد؛ اما بهای آن یک سوگند است.",choices:[["پذیرفتن سوگند","oath"],["پرسیدن راز نقشه","map"]]},
 secret:{title:"زبان سنگ‌ها",text:"سه نشانه را کنار هم می‌گذاری و سنگ‌ها با نوری فیروزه‌ای پاسخ می‌دهند. دروازه باز می‌شود و تالاری پر از نقش‌های باستانی پدیدار می‌گردد. یک نقش در میان همه می‌درخشد.",choices:[["لمس نقش درخشان","touch"],["ثبت نشانه‌ها و بازگشت","return"]]},
 trial:{title:"وارث سپیده‌دم",text:"با آرامش از آزمون می‌گذری. نگهبان زانو می‌زند و کلیدی زرین به تو می‌سپارد. شاید این پایان راه نباشد؛ اما اکنون دروازه‌ای تازه به رویت باز شده است.",choices:[["پایان این فصل","end"]]},
 passage:{title:"راه پنهان",text:"در پشت دیوار، راهرویی باریک به باغی زیرزمینی می‌رسد. آب زلال از میان سنگ‌ها می‌گذرد و صدای پرنده‌ای افسانه‌ای شنیده می‌شود.",choices:[["پایان این فصل","end"]]},
 oath:{title:"سوگند نگهبان",text:"سوگند را می‌پذیری و نقشه در دستانت روشن می‌شود. مسیر به شهری مدفون می‌رسد؛ شهری که نامش از حافظه جهان پاک شده است.",choices:[["پایان این فصل","end"]]},
 map:{title:"نقشه بی‌نام",text:"جنگجو لبخند می‌زند و می‌گوید: «پاسخ در مقصد نیست؛ در پرسشی است که جرئت پرسیدنش را داری.» سپس در مه ناپدید می‌شود.",choices:[["پایان این فصل","end"]]},
 touch:{title:"خاطره‌ای از آینده",text:"با لمس نقش، تصویری از شهری زرین در ذهن تو جان می‌گیرد. صدایی آرام می‌گوید: «این جهان با انتخاب‌های تو شکل می‌گیرد.» نخستین راز آشکار شده است.",choices:[["پایان این فصل","end"]]},
 return:{title:"نشان نخست",text:"نشانه‌ها را ثبت می‌کنی. اکنون می‌دانی که این دروازه تنها یکی از هفت دروازه جهان است. ماجراجویی تازه‌ای در انتظار توست.",choices:[["پایان این فصل","end"]]},
 end:{title:"پایان فصل نخست",text:"این فصل به پایان رسید، اما جهان هنوز رازهای بسیاری دارد. می‌توانی دوباره آغاز کنی و مسیر دیگری را برگزینی.",choices:[["بازگشت به آغاز","start"]]}
};
let storyProgress=0;
function renderStory(key){let n=storyNodes[key];$("#storyTitle").textContent=n.title;$("#storyText").textContent=n.text;$("#storySymbol").textContent=key==="end"?"✧":"⌁";$("#storyStep").textContent=key==="start"?"گام ۱ از ۳":key==="end"?"پایان فصل":"ادامه روایت";$("#storyOutcome").textContent=key==="end"?"هر بار می‌توانی راهی تازه انتخاب کنی.":"انتخاب تو مسیر روایت را دگرگون می‌کند.";$("#choices").innerHTML=n.choices.map(([label,next])=>`<button data-next="${next}">${label}</button>`).join("");$$("[data-next]").forEach(b=>b.addEventListener("click",()=>{storyProgress++;renderStory(b.dataset.next);if(b.dataset.next!=="start")award("story",20)}))}
renderStory("start");$("#restartStory").addEventListener("click",()=>renderStory("start"));
const state=JSON.parse(localStorage.getItem("lorenzoQuest")||'{"xp":0,"done":[]}');
function award(id,points){if(state.done.includes(id))return;state.done.push(id);state.xp+=points;localStorage.setItem("lorenzoQuest",JSON.stringify(state));updateXP();let b=$(`[data-quest="${id}"]`);if(b)b.disabled=true;notify(`${points} امتیاز تجربه به دست آوردی!`)}
function updateXP(){let level=Math.floor(state.xp/100)+1,inside=state.xp%100;$("#xp").textContent=state.xp.toLocaleString("fa-IR");$("#level").textContent=level.toLocaleString("fa-IR");$("#xpBar").style.width=inside+"%";$("#rank").textContent=level>=5?"نگهبان افسانه‌ها":level>=3?"کاوشگر کهن":"جوینده ناشناخته‌ها";$$("[data-quest]").forEach(b=>{if(state.done.includes(b.dataset.quest)){b.disabled=true;b.textContent="انجام‌شده"}})}
$$("[data-quest]").forEach(b=>b.addEventListener("click",()=>award(b.dataset.quest,b.dataset.quest==="map"?15:b.dataset.quest==="codex"?10:20)));updateXP();
const audio=$("#audio"),file=$("#audioFile");file.addEventListener("change",()=>{if(file.files&&file.files[0]){audio.src=URL.createObjectURL(file.files[0]);$("#musicStatus").textContent=file.files[0].name;audio.play().catch(()=>notify("برای پخش، دکمه پخش را بزن."))}});
$("#soundToggle").addEventListener("click",()=>{if(audio.paused){audio.play().catch(()=>notify("ابتدا یک فایل موسیقی انتخاب کن."))}else audio.pause()});
let secretClicks=0;$("#secretTrigger").addEventListener("click",()=>{secretClicks++;if(secretClicks>=5){secretClicks=0;notify("راز نخست: هفت قلمرو، یک کلید؛ کنجکاوی توست.");award("secret",25)}else notify("نشانه‌ای در تاریکی می‌درخشد...")});
