document.querySelectorAll("[data-order]").forEach(btn=>{
 btn.addEventListener("click",e=>{
  e.preventDefault();
  location.href="order.html?p="+encodeURIComponent(btn.dataset.order)+"&price="+encodeURIComponent(btn.closest(".card").querySelector(".price")?.innerText||"");
 });
});
