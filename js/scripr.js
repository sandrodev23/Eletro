let currentIndex = 0;
const produtos = document.querySelectorAll(".produto");

function showSlide(index) {
  produtos.forEach((produto) => (produto.style.display = "none"));
  produtos[index].style.display = "block";
}

function nextSlide() {
  currentIndex++;
  if (currentIndex >= produtos.length) {
    currentIndex = 0;
  }
  showSlide(currentIndex);
}

function prevSlide() {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = produtos.length - 1;
  }
  showSlide(currentIndex);
}

showSlide(currentIndex);

function scrollToSection(event) {
  event.preventDefault();
  document.querySelector("#produtos").scrollIntoView({
    behavior: "smooth",
  });
}

/* Modal */
const modal = document.getElementById("produtoModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalImage = document.getElementById("modalImage");
const closeBtn = document.querySelector(".close");

document.querySelectorAll(".openModal").forEach((button) => {
  button.addEventListener("click", function () {
    modalTitle.textContent = this.dataset.name;
    modalDescription.textContent = this.dataset.description;
    modalImage.src = this.dataset.image;
    modal.style.display = "flex";
  });
});

closeBtn.onclick = function () {
  modal.style.display = "none";
};

window.onclick = function (event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
};
