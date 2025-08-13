fetch('designs.json')
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById('designs-container');
    data.forEach(item => {
      container.innerHTML += `
        <div class="card">
          <img src="${item.image}" alt="${item.name}">
          <h3>${item.name}</h3>
          <p>${item.price}</p>
        </div>
      `;
    });
  })
  .catch(err => console.error("Error loading designs:", err));


  
document.addEventListener("scroll", function() {
  const navbar = document.querySelector(".custom-navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

fetch('products.json')
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById('products-container');
    data.forEach(item => {
      container.innerHTML += `
        <div class="feature-card">
          <img src="${item.image}" alt="${item.name}">
          <h3>${item.name}</h3>
          <p>${item.description}</p>
          <strong>${item.price}</strong><br>
          <a href="#" class="btn" style="margin-top: 10px;">View Details</a>
        </div>
      `;
    });
  })
  .catch(err => console.error("Error loading products:", err));
