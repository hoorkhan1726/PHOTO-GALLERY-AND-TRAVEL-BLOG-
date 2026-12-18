var currentCat = "all";
var visibleList = [];
var currentIndex = 0;

function toggleMenu() {
  var nav = document.getElementById("navLinks");
  if (nav.className == "nav-links") {
    nav.className = "nav-links show";
  } else {
    nav.className = "nav-links";
  }
}

function updateGallery() {
  var cards = document.getElementsByClassName("gallery-item");
  var searchBox = document.getElementById("searchInput");
  var noResults = document.getElementById("noResults");

  if (cards.length == 0) {
    return;
  }

  var searchText = searchBox.value.toLowerCase();
  visibleList = [];

  for (var i = 0; i < cards.length; i++) {
    var cat = cards[i].getAttribute("data-category");
    var caption = cards[i].getElementsByTagName("p")[0].innerHTML.toLowerCase();

    var matchesCat = (currentCat == "all" || cat == currentCat);
    var matchesText = (caption.indexOf(searchText) != -1);

    if (matchesCat && matchesText) {
      cards[i].style.display = "block";
      visibleList.push(cards[i]);
    } else {
      cards[i].style.display = "none";
    }
  }

  if (visibleList.length == 0) {
    noResults.style.display = "block";
  } else {
    noResults.style.display = "none";
  }
}

function filterPhotos(cat, button) {
  currentCat = cat;

  var buttons = document.getElementsByClassName("filter-btn");
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].className = "filter-btn";
  }
  button.className = "filter-btn active";

  updateGallery();
}

function showPhoto(index) {
  var item = visibleList[index];
  var img = item.getElementsByTagName("img")[0];
  var caption = item.getElementsByTagName("p")[0];

  document.getElementById("lightboxImg").src = img.src;
  document.getElementById("lightboxImg").alt = img.alt;
  document.getElementById("lightboxCaption").innerHTML = caption.innerHTML;
}

function openLightbox(card) {
  updateGallery();

  for (var i = 0; i < visibleList.length; i++) {
    if (visibleList[i] == card) {
      currentIndex = i;
      break;
    }
  }

  showPhoto(currentIndex);
  document.getElementById("lightbox").className = "lightbox open";
}

function nextPhoto() {
  currentIndex = currentIndex + 1;
  if (currentIndex >= visibleList.length) {
    currentIndex = 0;
  }
  showPhoto(currentIndex);
}

function prevPhoto() {
  currentIndex = currentIndex - 1;
  if (currentIndex < 0) {
    currentIndex = visibleList.length - 1;
  }
  showPhoto(currentIndex);
}

function closeLightbox() {
  document.getElementById("lightbox").className = "lightbox";
}
