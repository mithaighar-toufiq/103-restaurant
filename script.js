
"use strict";
var MENU=[
 {id:1,name:"Paneer Tikka",cat:"Starters",price:249,diet:"veg",desc:"Charred cottage cheese, mint chutney"},
 {id:2,name:"Chicken 65",cat:"Starters",price:299,diet:"nonveg",desc:"Spicy fried chicken, curry leaves"},
 {id:3,name:"Veg Manchuria",cat:"Starters",price:199,diet:"veg",desc:"Crisp veg dumplings, garlic sauce"},
 {id:4,name:"Butter Chicken",cat:"Mains",price:349,diet:"nonveg",desc:"Tomato-butter gravy, cream swirl"},
 {id:5,name:"Dal Tadka",cat:"Mains",price:219,diet:"veg",desc:"Yellow dal, ghee tempering"},
 {id:6,name:"Mutton Rogan Josh",cat:"Mains",price:429,diet:"nonveg",desc:"Slow-cooked mutton curry"},
 {id:7,name:"Veg Biryani",cat:"Biryani",price:229,diet:"veg",desc:"Seeraga samba rice, raita"},
 {id:8,name:"Chicken Dum Biryani",cat:"Biryani",price:319,diet:"nonveg",desc:"Layered dum style, mirchi salan"},
 {id:9,name:"Mutton Biryani",cat:"Biryani",price:399,diet:"nonveg",desc:"Tender mutton, saffron rice"},
 {id:10,name:"Butter Naan",cat:"Breads",price:60,diet:"veg",desc:"Tandoor naan, butter brush"},
 {id:11,name:"Garlic Naan",cat:"Breads",price:80,diet:"veg",desc:"Garlic and coriander topping"},
 {id:12,name:"Gulab Jamun (2 pc)",cat:"Desserts",price:99,diet:"veg",desc:"Warm, with cardamom syrup"},
 {id:13,name:"Double ka Meetha",cat:"Desserts",price:129,diet:"veg",desc:"Bread pudding, rabri"},
 {id:14,name:"Sweet Lassi",cat:"Beverages",price:99,diet:"veg",desc:"Thick curd, malai top"},
 {id:15,name:"Masala Chai",cat:"Beverages",price:49,diet:"veg",desc:"Ginger-cardamom brew"}];
var CATS=["All","Starters","Mains","Biryani","Breads","Desserts","Beverages"];
var KEY="tousi103",state=load(),activeCat="All";
function load(){try{var s=JSON.parse(localStorage.getItem(KEY));if(s&&s.cart)return s}catch(e){}return{cart:{},orders:[],bookings:[]}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function $(id){return document.getElementById(id)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function dish(id){return MENU.filter(function(m){return m.id===id})[0]}
function renderCats(){
 $("cats").innerHTML=CATS.map(function(c){return '<span class="cat'+(c===activeCat?" on":"")+'" data-c="'+c+'">'+c+"</span>"}).join("");
 var els=$("cats").querySelectorAll?$("cats").querySelectorAll(".cat"):[];
 for(var i=0;i<els.length;i++)(function(el){el.addEventListener("click",function(){activeCat=el.dataset.c;renderMenu()})})(els[i]);
}
function renderMenu(){
 renderCats();
 var q=$("search").value.trim().toLowerCase(),diet=$("diet").value;
 var list=MENU.filter(function(m){return(activeCat==="All"||m.cat===activeCat)&&(!diet||m.diet===diet)&&(!q||(m.name+" "+m.desc).toLowerCase().indexOf(q)>-1)});
 $("menu").innerHTML=list.length?list.map(function(m){
  return '<div class="dish"><div><b>'+esc(m.name)+'</b> <span class="'+m.diet+'"><svg width="9" height="9" viewBox="0 0 10 10" aria-hidden="true"><circle cx="5" cy="5" r="4" fill="currentColor"/></svg> '+(m.diet==="veg"?"Veg":"Non-veg")+"</span><br><small>"+esc(m.desc)+" · "+m.cat+'</small></div><span class="price">₹'+m.price+'</span><button data-id="'+m.id+'" class="add">Add</button></div>'}).join("")
  :'<p class="empty">No dishes match. Try a different search or category.</p>';
 var btns=$("menu").querySelectorAll?$("menu").querySelectorAll(".add"):[];
 for(var i=0;i<btns.length;i++)(function(b){b.addEventListener("click",function(){var id=b.dataset.id;state.cart[id]=(state.cart[id]||0)+1;save();renderCart()})})(btns[i]);
}
function cartTotal(){var t=0;for(var id in state.cart)t+=dish(+id).price*state.cart[id];return t}
function renderCart(){
 var ids=Object.keys(state.cart);
 if(!ids.length){$("cart").innerHTML='<p class="empty">Cart is empty — add dishes from the menu.</p>';$("total").textContent="";return}
 $("cart").innerHTML=ids.map(function(id){var m=dish(+id);
  return '<div class="dish"><div><b>'+esc(m.name)+"</b><br><small>₹"+m.price+" each</small></div><span><button data-id='"+id+"' data-d='-1' class='qty ghost'>-</button> <b>"+state.cart[id]+"</b> <button data-id='"+id+"' data-d='1' class='qty ghost'>+</button></span><span class='price'>₹"+(m.price*state.cart[id])+"</span></div>"}).join("");
 var sub=cartTotal(),gst=Math.round(sub*0.05);
 $("total").innerHTML="Subtotal ₹"+sub+" + GST 5% ₹"+gst+" = ₹"+(sub+gst);
 var btns=$("cart").querySelectorAll?$("cart").querySelectorAll(".qty"):[];
 for(var i=0;i<btns.length;i++)(function(b){b.addEventListener("click",function(){var id=b.dataset.id;state.cart[id]+= +b.dataset.d;if(state.cart[id]<=0)delete state.cart[id];save();renderCart()})})(btns[i]);
}
function renderHistory(){
 $("orders").innerHTML=state.orders.length?state.orders.slice().reverse().map(function(o){
  return '<div class="dish"><div><b>'+esc(o.id)+"</b> · "+esc(o.type)+"<br><small>"+esc(o.items)+" — "+esc(o.when)+'</small></div><span class="price">₹'+o.total+"</span></div>"}).join("")
  :'<p class="empty">No orders yet.</p>';
 $("bookings").innerHTML=state.bookings.length?"<h2 style='margin-top:16px'>Your reservations</h2>"+state.bookings.slice().reverse().map(function(b){
  return '<div class="dish"><div><b>'+esc(b.name)+"</b><br><small>"+b.guests+" guests · "+esc(b.date)+" at "+esc(b.time)+'</small></div><span class="ok">Confirmed</span></div>'}).join(""):"";
}
$("search").addEventListener("input",renderMenu);
$("diet").addEventListener("change",renderMenu);
$("orderBtn").addEventListener("click",function(){
 var name=$("ordName").value.trim();
 if(!Object.keys(state.cart).length){$("ordErr").textContent="Your cart is empty — add at least one dish.";return}
 if(name.length<2){$("ordErr").textContent="Enter your name for the order (at least 2 characters).";return}
 var items=Object.keys(state.cart).map(function(id){return dish(+id).name+" ×"+state.cart[id]}).join(", ");
 var sub=cartTotal(),total=sub+Math.round(sub*0.05);
 state.orders.push({id:"ORD-"+(1000+state.orders.length+1),type:$("orderType").value,items:items,total:total,when:new Date().toLocaleString()});
 state.cart={};$("ordErr").innerHTML='<span class="ok">Order placed for '+esc(name)+"! (Stored locally only — demo, no real kitchen.)</span>";
 save();renderCart();renderHistory();
});
$("bkBtn").addEventListener("click",function(){
 var name=$("bkName").value.trim(),phone=$("bkPhone").value.trim(),guests=parseInt($("bkGuests").value,10),date=$("bkDate").value,time=$("bkTime").value;
 if(name.length<2){$("bkErr").textContent="Enter your name (at least 2 characters).";return}
 if(!/^[6-9]\d{9}$/.test(phone)){$("bkErr").textContent="Enter a valid 10-digit Indian mobile number.";return}
 if(isNaN(guests)||guests<1||guests>20){$("bkErr").textContent="Guests must be between 1 and 20.";return}
 if(!date){$("bkErr").textContent="Pick a date.";return}
 if(new Date(date)<new Date(new Date().toDateString())){$("bkErr").textContent="Date cannot be in the past.";return}
 if(!time){$("bkErr").textContent="Select a time slot.";return}
 $("bkErr").innerHTML='<span class="ok">Table reserved for '+esc(name)+"!</span>";
 state.bookings.push({name:name,phone:phone,guests:guests,date:date,time:time});save();renderHistory();
});
$("clearBtn").addEventListener("click",function(){state={cart:{},orders:[],bookings:[]};save();renderCart();renderHistory()});
renderMenu();renderCart();renderHistory();
