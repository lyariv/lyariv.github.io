var panel = document.getElementById("nav-dialog"),
    hamburger = document.getElementById("hamburger");

// The menu button opens the phone menu.
hamburger.addEventListener("click", function(){
    panel.showModal();
});

// Tapping anywhere outside the menu closes it.
panel.addEventListener("click", function(e){
    if(e.target !== panel) return;
    var r = panel.getBoundingClientRect();
    if(e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom){
        panel.close();
    }
});
