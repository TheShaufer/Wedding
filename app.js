'use strict';
const config=window.WEDDING;
document.querySelector('#title').textContent=config.title;
document.querySelector('#date').textContent=config.date;
document.querySelector('#address').textContent=config.address;
document.querySelector('#directions').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(config.address);
const code=new URLSearchParams(location.search).get('invite');
const household=Object.hasOwn(window.HOUSEHOLDS,code)?window.HOUSEHOLDS[code]:null;
const form=document.querySelector('#rsvp-form'),notice=document.querySelector('#notice');
if(!household){
 document.querySelector('#invitation').textContent='Your personal invitation';
 notice.textContent='Please open the link from your invitation or scan your household’s QR code to RSVP. If it isn’t working, contact the couple.';
 form.hidden=true;
}else{
 document.querySelector('#invitation').textContent='An invitation for '+household.label+'’s household';
 document.querySelector('#invite').value=code;
 household.guests.forEach((guest,i)=>{
  const fieldset=document.createElement('fieldset'),legend=document.createElement('legend');
  legend.textContent=guest.name;
  if(guest.child){const badge=document.createElement('span');badge.className='child';badge.textContent='Child';legend.append(badge);}
  fieldset.append(legend);
  const choices=document.createElement('div');choices.className='choices';
  [['yes','Joyfully accepts'],['no','Regretfully declines']].forEach(([value,text])=>{
   const label=document.createElement('label'),input=document.createElement('input');
   input.type='radio';input.name='attendance_'+i;input.value=value;input.required=true;
   label.append(input,document.createTextNode(' '+text));choices.append(label);
  });
  const diet=document.createElement('label');diet.className='field';diet.textContent='Dietary restrictions or allergies (optional)';
  const textarea=document.createElement('textarea');textarea.name='diet_'+i;textarea.maxLength=500;textarea.rows=2;textarea.placeholder='For example: vegetarian, gluten-free, peanut allergy';diet.append(textarea);
  fieldset.append(choices,diet);document.querySelector('#guests').append(fieldset);
 });
 const configured=/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(config.rsvpEndpoint);
 if(!configured){notice.textContent='Preview only — RSVP saving has not been connected yet.';document.querySelector('#submit').disabled=true;}
 else{form.action=config.rsvpEndpoint;}
 form.addEventListener('submit',event=>{
  if(!configured){event.preventDefault();return;}
  document.querySelector('#submit').disabled=true;
  document.querySelector('#submit').textContent='Sending…';
 });
}
window.addEventListener('pageshow',()=>{if(household&&form.action===config.rsvpEndpoint){document.querySelector('#submit').disabled=false;document.querySelector('#submit').textContent='Send our RSVP ♡';}});
