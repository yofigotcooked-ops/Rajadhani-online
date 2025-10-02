// Initial menu
let menu = [
  {name:"Paneer Butter Masala", desc:"Delicious paneer curry", price:250, image:"https://via.placeholder.com/200", sizeApplicable:true, category:"food"},
  {name:"Veg Biryani", desc:"Spicy vegetable biryani", price:200, image:"https://via.placeholder.com/200", sizeApplicable:true, category:"food"},
  {name:"Parotta", desc:"Soft layered flatbread", price:15, image:"https://via.placeholder.com/200", sizeApplicable:false, category:"food"},
  {name:"Lime Juice", desc:"Refreshing drink", price:30, image:"https://via.placeholder.com/200", sizeApplicable:false, category:"drink"}
];

let cart = [];
let currentOtp = null;

// Admin access
const urlParams = new URLSearchParams(window.location.search);
if(urlParams.get('admin')==='1234'){ document.getElementById('adminPanel').style.display='block'; }

// Render menu
function renderMenu(){
  const menuDiv=document.getElementById('menu');
  menuDiv.innerHTML='';
  menu.forEach((item)=>{
    const div=document.createElement('div'); div.className='card';
    let sizeSelect='';
    if(item.sizeApplicable){
      sizeSelect=`<select class="size-select">
                    <option value="quarter">Quarter</option>
                    <option value="half">Half</option>
                    <option value="full">Full</option>
                  </select>`;
    }
    div.innerHTML=`
      <img src="${item.image}" alt="${item.name}">
      <h3>${item.name}</h3>
      <p>${item.desc}</p>
      <p><strong>₹${item.price}</strong></p>
      <p>Quantity: <input type="number" min="1" value="1" class="qty-input" style="width:50px"></p>
      ${sizeSelect}
      <button class="add-btn">Add</button>
    `;
    menuDiv.appendChild(div);

    const btn=div.querySelector('button.add-btn');
    btn.addEventListener('click', ()=>{
      const qty=parseInt(div.querySelector('.qty-input').value)||1;
      let size=item.sizeApplicable?div.querySelector('.size-select').value:'none';
      cart.push({...item, quantity:qty, chosenSize:size});
      btn.disabled=true; btn.classList.add('disabled');
      renderCart();
    });
  });
}

// Render cart
function renderCart(){
  const list=document.getElementById('cartList'); list.innerHTML='';
  let total=0;
  cart.forEach((i, idx)=>{
    const li=document.createElement('li');
    li.innerHTML=`${i.name} ${i.chosenSize!=='none'? '('+i.chosenSize+')':''} x${i.quantity} - ₹${i.price*i.quantity} 
                  <button class="remove-btn" onclick="removeItem(${idx})">Remove</button>`;
    list.appendChild(li);
    total+=i.price*i.quantity;
  });
  document.getElementById('total').innerText=total;
}

// Remove item
function removeItem(idx){
  const removed=cart.splice(idx,1)[0]; renderCart();
  const buttons=document.querySelectorAll('.menu .card button');
  buttons.forEach(btn=>{
    if(btn.parentElement.querySelector('h3').innerText===removed.name){ btn.disabled=false; btn.classList.remove('disabled'); }
  });
}

// Place order (with OTP)
document.getElementById('placeOrder').addEventListener('click', ()=>{
  let name=document.getElementById('name').value.trim();
  let phone=document.getElementById('phone').value.trim();
  let address=document.getElementById('address').value.trim();
  let valid=true;
  if(name.length<2){document.getElementById('nameError').innerText="Enter a valid name"; valid=false;} else document.getElementById('nameError').innerText="";
  if(!/^[0-9]{10}$/.test(phone)){document.getElementById('phoneError').innerText="Enter a valid 10-digit number"; valid=false;} else document.getElementById('phoneError').innerText="";
  if(address.length<5){document.getElementById('addressError').innerText="Enter a valid address"; valid=false;} else document.getElementById('addressError').innerText="";
  if(!valid||cart.length===0) return;

  currentOtp=Math.floor(1000+Math.random()*9000);
  alert("Your OTP is: "+currentOtp);
  document.getElementById('otpSection').style.display='block';
});

// Confirm OTP
document.getElementById('confirmOtpBtn').addEventListener('click', ()=>{
  let otp=document.getElementById('otpInput').value.trim();
  if(otp!==String(currentOtp)){ document.getElementById('otpError').innerText="Incorrect OTP"; return; }
  document.getElementById('otpError').innerText="";
  document.getElementById('otpSection').style.display='none';

  const receipt=document.getElementById('receiptList'); receipt.innerHTML='';
  let total=0;
  cart.forEach(i=>{
    const li=document.createElement('li');
    li.innerText=`${i.name} ${i.chosenSize!=='none'? '('+i.chosenSize+')':''} x${i.quantity} - ₹${i.price*i.quantity}`;
    receipt.appendChild(li); total+=i.price*i.quantity;
  });
  document.getElementById('receiptTotal').innerText=total;
  document.getElementById('receipt').style.display='block';
  cart=[]; renderCart();
});

// Admin add dish
document.getElementById('addDishBtn')?.addEventListener('click', ()=>{
  const name=document.getElementById('dishName').value.trim();
  const desc=document.getElementById('dishDesc').value.trim();
  const price=parseInt(document.getElementById('dishPrice').value);
  const image=document.getElementById('dishImage').value.trim()||"https://via.placeholder.com/200";
  const sizeOpt=document.getElementById('dishSizeOption').value==="size";
  const category=document.getElementById('dishCategory').value;
  if(name&&price){ menu.push({name,desc,price,image,sizeApplicable:sizeOpt,category}); renderMenu(); }
});

renderMenu();