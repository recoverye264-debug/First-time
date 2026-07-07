metnShafey.forEach((value, index) => {
  document.body.innerHTML += `
    <div class="list-containor">
      <h3>List ${index+1}</h3>
      <p>${value.level}</p>
      <p>${value.name}</p>
      <button class="js-btn" data-kitab-name="${value.name}">button ${index+1}</button>
    </div>
  `;
}
);
let btn = document.querySelectorAll('.js-btn');
btn.forEach((value, index) => {
  value.addEventListener('click', () => {
  let name = value.dataset.kitabName;
  yetekera.push({
    name: name,
    time: 2
  });
  console.log(yetekera);
});
});
