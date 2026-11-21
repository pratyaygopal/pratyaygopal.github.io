const menu=document.querySelector('.menu-toggle');
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu');menu.querySelector('span').textContent=open?'−':'+';document.querySelector('#main-nav').classList.toggle('open',open)});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menu?.getAttribute('aria-expanded')==='true'){menu.click();menu.focus()}});
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{let count=0;document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});document.querySelectorAll('[data-category]').forEach(row=>{row.hidden=button.dataset.filter!=='All'&&row.dataset.category!==button.dataset.filter;if(!row.hidden)count++});document.querySelector('.filter-status').textContent=`Showing ${count} solutions`;}));
const form=document.querySelector('#contact-form');
if(form){const requested=new URLSearchParams(location.search).get('product');if([...form.elements.product.options].some(o=>o.value===requested))form.elements.product.value=requested;form.addEventListener('submit',event=>{event.preventDefault();const data=new FormData(form);const product=form.elements.product.selectedOptions[0].textContent;const message=`Hello DevRaQ team,\n\nI'm interested in: ${product}.\n\n${data.get('message')}\n\nName: ${data.get('name')}\nCompany: ${data.get('company')}\nEmail: ${data.get('email')}`;document.querySelector('#inquiry-preview').value=message;document.querySelector('#email-draft').href=`mailto:devraq@thinkcloud.in?subject=${encodeURIComponent('DevRaQ inquiry — '+product)}&body=${encodeURIComponent(message)}`;document.querySelector('#form-result').hidden=false;document.querySelector('#form-result').scrollIntoView({behavior:'smooth',block:'nearest'})});document.querySelector('#copy-inquiry').addEventListener('click',async event=>{const field=document.querySelector('#inquiry-preview');try{await navigator.clipboard.writeText(field.value);event.target.textContent='Copied'}catch{field.focus();field.select();event.target.textContent='Select and copy the message'}})}

// Direct category navigation from the global header.
const category = new URLSearchParams(location.search).get('category');
if (['Build', 'Validate', 'Operate'].includes(category)) {
  document.querySelector(`[data-filter="${category}"]`)?.click();
}
// Brief entry motion respects the visitor's reduced-motion preference.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-ready');
        sectionObserver.unobserve(entry.target);
      }
    });
  }, {threshold: 0.12});
  document.querySelectorAll('.mission, .system-panel, .platform-editorial').forEach(section => sectionObserver.observe(section));
}
