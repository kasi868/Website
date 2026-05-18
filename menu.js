const tabs=document.querySelectorAll(".tab");
const grids=document.querySelectorAll(".menu-grid");

tabs.forEach(tab=>{

    tab.addEventListener("click",()=>{

        tabs.forEach(btn=>{
            btn.classList.remove("active");
        });

        grids.forEach(grid=>{
            grid.classList.remove("active");
        });


        tab.classList.add("active");

        document
        .getElementById(tab.dataset.tab)
        .classList.add("active");

    });

});