(() => {
 const toggle=document.querySelector('.menu-toggle');
 const nav=document.getElementById('MainNavigation');
 if(toggle&&nav){
  const close=()=>{toggle.setAttribute('aria-expanded','false');nav.classList.remove('is-open');};
  toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open);});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('is-open')){close();toggle.focus();}});
  document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!toggle.contains(e.target))close();});
 }
 function setupVariants(scope){
  scope.querySelectorAll('[data-variant-selector]').forEach(select=>{
   if(select.dataset.ready)return;
   select.dataset.ready='true';
   select.addEventListener('change',()=>{
    const option=select.selectedOptions[0];
    const info=select.closest('.product-info');
    if(!option||!info)return;
    const price=info.querySelector('.product-price');
    const button=info.querySelector('[data-add-to-cart]');
    if(price)price.textContent=option.dataset.price;
    if(button){button.disabled=option.dataset.available!=='true';button.textContent=button.disabled?'Sold out':'Add to bag';}
    const url=new URL(location.href);url.searchParams.set('variant',select.value);history.replaceState({},'',url);
   });
  });
 }
 setupVariants(document);
 document.addEventListener('shopify:section:load',e=>setupVariants(e.target));
})();
