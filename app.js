const form=document.querySelector('#bookingForm');
const service=document.querySelector('#serviceSelect');
const addon=document.querySelector('#addonSelect');
const total=document.querySelector('#total');
const prices={'Mini Valet':50,'Full Valet':100};
function updateTotal(){total.textContent='€'+(prices[service.value]+(addon.value==='Glaco Rain Repellent'?15:0));}
service.addEventListener('change',updateTotal);addon.addEventListener('change',updateTotal);
document.querySelectorAll('.choose-service').forEach(button=>button.addEventListener('click',()=>{
  service.value=button.dataset.service;
  if(button.dataset.addon) addon.value=button.dataset.addon;
  updateTotal();document.querySelector('#booking').scrollIntoView({behavior:'smooth'});
}));
document.querySelector('#menuButton').addEventListener('click',()=>document.querySelector('#nav').classList.toggle('open'));
document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('#nav').classList.remove('open')));
document.querySelector('#year').textContent=new Date().getFullYear();
form.addEventListener('submit',e=>{
  e.preventDefault();
  const data=Object.fromEntries(new FormData(form).entries());
  data.estimatedTotal=prices[data.service]+(data.addon==='Glaco Rain Repellent'?15:0);
  data.createdAt=new Date().toISOString();
  const bookings=JSON.parse(localStorage.getItem('jueneDemoBookings')||'[]');
  bookings.push(data);localStorage.setItem('jueneDemoBookings',JSON.stringify(bookings));
  const box=document.querySelector('#confirmation');
  box.hidden=false;
  box.innerHTML='<strong>Enquiry saved on this device.</strong><br>Thank you, '+escapeHtml(data.name)+'. Your estimated total is €'+data.estimatedTotal+'. This is a demonstration only — your appointment is not yet confirmed and the business has not received this request.';
  form.reset();updateTotal();box.scrollIntoView({behavior:'smooth'});
});
function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
