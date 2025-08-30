// Small animation for hover effects

document.querySelectorAll("main ul li").forEach(item => {

  item.addEventListener("click", () => {

    alert("You clicked on: " + item.textContent);

  });

});