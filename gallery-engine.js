
document.addEventListener("DOMContentLoaded", function () {

  const filtersContainer =
    document.getElementById("galleryV2Filters");

  const contentContainer =
    document.getElementById("galleryV2Content");

  const lightbox =
    document.getElementById("galleryV2Lightbox");

  const lightboxImage =
    document.getElementById("galleryV2LightboxImage");

  const closeButton =
    document.getElementById("galleryV2Close");


  let activeFilter = "all";


  // Get all events from the configuration
  function getAllEvents() {

    return GALLERY_CONFIG.categories.flatMap(category =>
      category.events.map(event => ({
        ...event,
        categoryId: category.id,
        categoryName: category.name
      }))
    );

  }


  // Create filter buttons
  function renderFilters() {

    const events = getAllEvents();

    const years = [...new Set(
      events.map(event => event.year)
    )].sort((a, b) => a - b);

const categories = GALLERY_CONFIG.categories;

const filterOptions = [
  { id: "all", label: "All" },

  ...categories.map(category => ({
    id: "category:" + category.id,
    label: category.name
  })),

  ...years.map(year => ({
    id: "year:" + year,
    label: String(year)
  }))
];

    filtersContainer.innerHTML = "";

    filterOptions.forEach(option => {

      const button = document.createElement("button");

      button.type = "button";
      button.className = "gallery-v2-filter";
      button.textContent = option.label;

      if (option.id === activeFilter) {
        button.classList.add("active");
      }

      button.addEventListener("click", function () {

        activeFilter = option.id;

        renderFilters();
        renderGallery();

      });

      filtersContainer.appendChild(button);

    });

  }


  // Build gallery
  function renderGallery() {

    const events = getAllEvents();

const filteredEvents = events.filter(event => {

  if (activeFilter === "all") return true;

  if (activeFilter.startsWith("category:")) {
    return event.categoryId === activeFilter.replace("category:", "");
  }

  if (activeFilter.startsWith("year:")) {
    return String(event.year) === activeFilter.replace("year:", "");
  }

  return true;

});

    contentContainer.innerHTML = "";

    if (filteredEvents.length === 0) {

      contentContainer.innerHTML =
        '<div class="gallery-v2-empty">No photographs available.</div>';

      return;
    }


    filteredEvents.forEach(event => {

      const eventSection = document.createElement("section");

      eventSection.className = "gallery-v2-event";


      // Event heading
      const header = document.createElement("div");

      header.className = "gallery-v2-event-header";


      const heading = document.createElement("h2");

      heading.textContent = event.title;

      header.appendChild(heading);


      // Google Photos album link
      if (event.albumUrl) {

        const albumLink = document.createElement("a");

        albumLink.className = "gallery-v2-album-link";
        albumLink.href = event.albumUrl;
        albumLink.target = "_blank";
        albumLink.rel = "noopener noreferrer";
        albumLink.textContent = "View All Photos";

        header.appendChild(albumLink);

      }


      eventSection.appendChild(header);


      // Thumbnail grid
      const grid = document.createElement("div");

      grid.className = "gallery-v2-grid";


      event.thumbnails.forEach(photo => {

        const imageContainer = document.createElement("div");

        imageContainer.className = "gallery-v2-image";


        const image = document.createElement("img");

        image.src = photo.src;
        image.alt = photo.alt || event.title;
        image.loading = "lazy";


        image.addEventListener("click", function () {

          openLightbox(photo.src, image.alt);

        });


        imageContainer.appendChild(image);
        grid.appendChild(imageContainer);

      });


      eventSection.appendChild(grid);

      contentContainer.appendChild(eventSection);

    });

  }


  // Open lightbox
  function openLightbox(src, alt) {

    lightboxImage.src = src;
    lightboxImage.alt = alt;

    lightbox.classList.add("open");

    document.body.style.overflow = "hidden";

  }


  // Close lightbox
  function closeLightbox() {

    lightbox.classList.remove("open");

    lightboxImage.src = "";

    document.body.style.overflow = "";

  }


  closeButton.addEventListener("click", closeLightbox);


  lightbox.addEventListener("click", function (event) {

    if (event.target === lightbox) {
      closeLightbox();
    }

  });


  document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
      closeLightbox();
    }

  });


  // Initial rendering
  renderFilters();
  renderGallery();

});
