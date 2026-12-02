const MENU=[
["Tandoori Nights","#ff6a1a",[["Jumbo Leg",120],["Chicken Tikka (10 pcs)",140],["Reshmi Tikka (10 pcs)",180],["Malai Tikka (10 pcs)",200],["Hariyali Tikka (10 pcs)",200],["Afghani Tikka (10 pcs)",250]]],
["Shandar Sandwich","#f8b813",[["Veg Sandwich",50],["Chicken Sandwich",80],["Paneer Sandwich",80],["Add-On: Extra Cheese",20,1]]],
["Fishy Affairs","#1fa393",[["Fish Fingers (6 pcs)",120],["Chilli Fish (10 pcs)",220]]],
["Momo K Dhage","#e0407a",[["Veg Steamed Momos (8 pcs)",50],["Chicken Steamed Momos (8 pcs)",60],["Veg Fried Momos (8 pcs)",60],["Chicken Fried Momos (8 pcs)",70],["Veg Pan-Fried Momos (8 pcs)",90],["Chicken Pan-Fried Momos (8 pcs)",100]]],
["Burgirr","#f8b813",[["Momo Burger",50],["Chicken Patty Burger",60],["Tandoori Chicken Burger",70],["Paneer Burger",70],["Tandoori Paneer Burger",80],["XXL Burger",100],["Add-On: Extra Cheese",20,1]]],
["Rice to Meet You","#1fa393",[["Jeera Rice",80],["Veg Fried Rice",90],["Paneer Fried Rice",110],["Chicken Fried Rice",110],["Black Pepper Butter Rice",110],["Egg Chicken Fried Rice",120],["Schezuan Fried Rice",120],["Mix Fried Rice",160]]],
["Biryaniverse","#ff6a1a",[["Chicken Biryani",100],["Mutton Biryani",160]]],
["Curry Up & Eat Non Veg","#e0407a",[["Chicken Pakora (6 pcs)",120],["Chicken Kosha (4 pcs)",160],["Chicken 65",160],["Chilli Chicken Lollipop (6 pcs)",180],["Chilli Chicken (With Bone)",200],["Chicken Boneless (10 pcs)",200],["Shahi Chicken (6 pcs)",220],["Chicken Bharta",220],["Kadhai Chicken (6 pcs)",220],["Drums of Heaven (4 pcs)",220],["Chicken Handi (6 pcs)",240],["Chicken Do Pyaza (8 pcs)",240],["Chicken Rezala (6 pcs)",250],["Tandoori Malai Chicken (6 pcs)",250]]],
["Curry Up & Eat Veg","#f8b813",[["Chana Masala",90],["Veg Manchurian",100],["Gobi Masala",120],["Mix Veg Paneer",130],["Paneer Jalfrezi",140],["Matar Paneer",150],["Paneer Do Pyaza",200],["Kadhai Paneer",220],["Chilli Paneer",220],["Paneer Butter Masala",260]]]
];
const grid=document.getElementById("menuGrid"),chips=document.getElementById("chips");
const esc=s=>s.replace(/&/g,"&amp;");
grid.innerHTML=MENU.map(([n,c,items],i)=>`<article class="cat" data-i="${i}" style="--c:${c}"><h3>${esc(n)}</h3><ul>${items.map(([a,p,add])=>`<li${add?' class="add"':''}><span>${esc(a)}</span><span>₹${p}</span></li>`).join("")}</ul></article>`).join("");
const names=["All",...MENU.map(m=>m[0])];
chips.innerHTML=names.map((n,i)=>`<button class="chip" data-f="${i-1}" aria-pressed="${i==0}">${esc(n)}</button>`).join("");
chips.addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;chips.querySelectorAll(".chip").forEach(x=>x.setAttribute("aria-pressed",x===b));const f=+b.dataset.f;grid.querySelectorAll(".cat").forEach(c=>c.hidden=f>=0&&+c.dataset.i!==f)});
(()=>{const h=+new Date().toLocaleString("en-GB",{hour:"2-digit",hour12:false,timeZone:"Asia/Kolkata"});const el=document.getElementById("openNow"),open=h>=17&&h<23;el.textContent=open?"Open now until 11 pm":"Opens today at 5 pm";el.classList.toggle("closed",!open)})();
const nav=document.getElementById("nav"),bg=document.querySelector(".burger");
bg.onclick=()=>bg.setAttribute("aria-expanded",nav.classList.toggle("show"));
nav.onclick=e=>{if(e.target.tagName=="A"){nav.classList.remove("show");bg.setAttribute("aria-expanded","false")}};
document.getElementById("form").addEventListener("submit",e=>{e.preventDefault();const n=document.getElementById("name").value.trim(),m=document.getElementById("msg").value.trim(),s=document.getElementById("status");if(!n||!m){s.textContent="Please enter your name and a message.";return}const t=`Hi Fusion Garden, I'm ${n}. ${document.getElementById("type").value}: ${m}`;window.open("https://wa.me/919872630071?text="+encodeURIComponent(t),"_blank","noopener");s.textContent="Opening WhatsApp with your message."});