const preview=document.querySelector('#preview'),picture=preview.firstElementChild,modal=document.querySelector('dialog')
const options=document.querySelectorAll('[data-view]')
for(const button of options)button.onclick=()=>{
 const name=button.dataset.view
 for(const other of options)other.setAttribute('aria-pressed',String(other===button))
 picture.src=preview.href='assets/'+name+'.png'
 picture.alt='JJ’s Card Corner '+name+' with sample data'
 document.querySelector('#explore').href='demo/#'+name
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)picture.animate([{opacity:.5,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:260,easing:'ease-out'})
}
function enlarge(e){
 e.preventDefault()
 const image=modal.querySelector('img')
 image.src=picture.src
 image.alt=picture.alt
 modal.showModal()
}
document.querySelector('#zoom').onclick=enlarge
preview.onclick=enlarge
modal.onclick=()=>modal.close()
