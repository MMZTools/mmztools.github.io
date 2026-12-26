// Homepage only: tool search and category filters.
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
$$(".chip").forEach(c=>c.onclick=()=>{$$(".chip").forEach(x=>x.classList.remove("active"));c.classList.add("active");filterTools()});
$("#toolSearch").addEventListener("input",filterTools);
function filterTools(){let q=$("#toolSearch").value.toLowerCase(),cat=$(".chip.active").dataset.filter,n=0;$$(".tool-card").forEach(c=>{let show=(cat==="all"||c.dataset.category===cat)&&c.innerText.toLowerCase().includes(q);c.hidden=!show;if(show)n++});$("#noResults").hidden=n>0}
