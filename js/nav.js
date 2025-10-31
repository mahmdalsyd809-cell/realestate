// Close the top notice nav when the .btn-x button is clicked.
(function(){
  var btn = document.getElementById('btnX');
  var nav = document.getElementById('topNotice');
  if(!btn || !nav) return;

  btn.addEventListener('click', function(){
    // add hidden class to trigger CSS transition
    nav.classList.add('hidden');
    // remove element after transition ends
    function onEnd(e){
      // ensure we react only to transform/opacity transition
      if(e && e.propertyName && !(e.propertyName === 'transform' || e.propertyName === 'opacity')) return;
      if(nav && nav.parentNode){
        nav.parentNode.removeChild(nav);
      }
      nav.removeEventListener('transitionend', onEnd);
    }
    // fallback: if transitionend doesn't fire, remove after 600ms
    nav.addEventListener('transitionend', onEnd);
    setTimeout(function(){
      // If still in DOM after 600ms, remove it
      if(nav && nav.parentNode){
        nav.parentNode.removeChild(nav);
      }
    }, 1000);
  });
})();
