/* Presentation only: never modifies damage, rewards, input or timing. */
(()=>{
 const originalHurt=hurt;
 hurt=function(w,e){const before=w.hp;originalHurt(w,e);if(w.hp<before){document.body.classList.remove('damage-feedback');void document.body.offsetWidth;document.body.classList.add('damage-feedback');setTimeout(()=>document.body.classList.remove('damage-feedback'),300)}};
})();
