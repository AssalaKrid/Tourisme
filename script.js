//BD statiques nestocki fiha 
/*les donnees*/
const hotelsData = [
  {
    id: 1,
    name: "Le Palace Tunis",
    city: "Tunis",
    location: "Centre-ville, Tunis",
    stars: 5,
    price: 180,
    description: "Hôtel de luxe au cœur de la capitale, alliant charme traditionnel et confort moderne.",
    image: "h_palace_tun.webp",
    amenities: ["WiFi", "Piscine", "Spa", "Restaurant"],
  },
  {
    id: 2,
    name: "Hammamet Beach Resort",
    city: "Hammamet",
    location: "Zone touristique, Hammamet",
    stars: 5,
    price: 220,
    description: "Resort tout inclus avec plage privée et animations quotidiennes pour toute la famille.",
    image: "Hammamet_Beach_Resort.jfif.jpg",
    amenities: ["Plage privée", "All-inclusive", "Kids club", "Spa"],
  },
  {
    id: 3,
    name: "Djerba Paradise",
    city: "Djerba",
    location: "Plage de Sidi Mahrez, Djerba",
    stars: 4,
    price: 150,
    description: "Hôtel familial face à la mer avec service attentionné et cuisine méditerranéenne.",
    image: "Joya_paradise_2.webp",
    amenities: ["Vue mer", "Restaurant", "Piscine", "Plongée"],
  },
  {
    id: 4,
    name: "Sousse Pearl Hotel",
    city: "Sousse",
    location: "Port El Kantaoui, Sousse",
    stars: 4,
    price: 140,
    description: "Établissement moderne à proximité de la marina et du golf international.",
    image: "hotel-sousse-the-pearl.jpg",
    amenities: ["Golf", "Marina", "WiFi", "Fitness"],
  },
  {
    id: 5,
    name: "Sahara Tozeur Hotel",
    city: "Tozeur",
    location: "Centre-ville, Tozeur",
    stars: 4,
    price: 95,
    description: "Hôtel authentique avec architecture traditionnelle, porte du désert tunisien.",
    image: "hotel_tozeur.jfif",
    amenities: ["Excursions", "Piscine", "Restaurant", "Clim"],
  },
  {
    id: 6,
    name: "La Médina Boutique Hotel",
    city: "Tunis",
    location: "Médina de Tunis",
    stars: 3,
    price: 75,
    description: "Charmant hôtel boutique dans un riad restauré au cœur de la médina.",
    image: "medina-boutique-hotel.jfif",
    amenities: ["WiFi", "Terrasse", "Petit-déj", "Vue médina"],
  },
  {
    id: 7,
    name: "Monastir Marina Resort",
    city: "Monastir",
    location: "Marina de Monastir",
    stars: 5,
    price: 200,
    description: "Resort haut de gamme avec vue panoramique sur la marina et le mausolée.",
    image: "cap_monastir.jfif",
    amenities: ["Marina", "Spa", "Thalasso", "Golf"],
  },
  {
    id: 8,
    name: "Hammamet Garden Hotel",
    city: "Hammamet",
    location: "Yasmine Hammamet",
    stars: 3,
    price: 110,
    description: "Hôtel convivial entouré de jardins luxuriants, idéal pour les familles.",
    image: "garden-hotel-tunisia.jpg",
    amenities: ["Jardin", "Piscine", "Animations", "WiFi"],
  },
  {
    id: 9,
    name: "Djerba Sun Club",
    city: "Djerba",
    location: "Zone touristique, Djerba",
    stars: 4,
    price: 165,
    description: "Club de vacances animé avec programme all-inclusive et sports nautiques.",
    image: "beach-club-hotel-djerba.jpg",
    amenities: ["All-inclusive", "Sports nautiques", "Animations", "Kids club"],
  },
  {
    id: 10,
    name: "Sousse Riadh Palms",
    city: "Sousse",
    location: "Centre-ville, Sousse",
    stars: 5,
    price: 190,
    description: "Hôtel de prestige avec service 5 étoiles et proximité de la médina UNESCO.",
    image: "hotel-pool-tunisia.jfif",
    amenities: ["Spa", "Restaurant gastronomique", "Piscine", "Centre d'affaires"],
  },
  {
    id: 11,
    name: "Tozeur Palm Beach",
    city: "Tozeur",
    location: "Route de Nefta, Tozeur",
    stars: 3,
    price: 85,
    description: "Hôtel économique avec piscine, point de départ idéal pour les excursions désert.",
    image: "Tozeur-Palm-Beach.jfif",
    amenities: ["Piscine", "Parking", "Restaurant", "Excursions"],
  },
  {
    id: 12,
    name: "Carthage Thalasso Resort",
    city: "Tunis",
    location: "Gammarth, Tunis",
    stars: 5,
    price: 240,
    description: "Resort de luxe avec centre de thalassothérapie réputé face à la Méditerranée.",
    image: "thalasso-resort-tunisia.jfif",
    amenities: ["Thalasso", "Plage privée", "Spa", "Restaurant étoilé"],
  },
]
//Get.item bech nrecuperi iha les user
//eli msajlin 3al navigateur
const registeredUsers = JSON.parse(localStorage.getItem("registeredUsers") || "[]")

//stocker user connecté//
let currentUser = null
//Hôtel sélectionné pour réservation//
let selectedHotelForBooking = null
const bootstrap = window.bootstrap // Declare the bootstrap variable

// INITIALISATION AU CHARGEMENT DE LA PAGE
document.addEventListener("DOMContentLoaded", () => {
  checkAuthentication()/*verifier si user connecté*/

  // Déterminer quelle page est active
  const currentPage = window.location.pathname.split("/").pop() || "index.html"

  // Initialiser selon la page et charge uniquement le js de la page
  if (currentPage === "hotels.html") {
    initHotelsPage()
  } else if (currentPage === "galerie.html") {
    initGalleryPage()
  } else if (currentPage === "contact.html") {
    initContactForm()
  } else if (currentPage === "login.html") {
    initAuthForms()
  } else if (currentPage === "historique.html") {
    if (!checkUserAuthentication()) {
      showAuthOverlay()
      return
    }
    initHistoriquePage()
  }

  // Animation au scroll pour tous les éléments
  initScrollAnimations()

  // Initialiser les boutons favoris dans la galerie
  if (document.querySelector(".gallery-grid")) {
    initializeFavoriteButtons()/*Met à jour les cœurs dans la galerie*/
  }
})

// fonctions pour authentification et de check si user connecté ou nn

function checkAuthentication() {
  const user = localStorage.getItem("currentUser")
  if (user) {
    currentUser = JSON.parse(user)
    updateNavbarForLoggedUser()/*bech yetzed esem w icon*/
  }
}

function checkUserAuthentication() {
  const user = localStorage.getItem("currentUser")
  /*verifier si user stocké*/
  return user !== null
}

function showAuthOverlay() {/*ecran bloqué ken mch connecté*/
  const overlay = document.getElementById("authOverlay")
  if (overlay) {
    overlay.style.display = "flex"
  }
}

function updateNavbarForLoggedUser() {
  const loginLinks = document.querySelectorAll(".btn-login")
  loginLinks.forEach((link) => {
    if (currentUser) {
      link.innerHTML = `<i class="fas fa-user-circle"></i> ${currentUser.firstName}`/*icon-prenom*/
      link.href = "#"
      link.addEventListener("click", (e) => {
        e.preventDefault()
        showUserMenu()
      })
    }
  })
}

function showUserMenu() {
  //*confirmation de déconnexion*//
  /*popup deconnexion*/const modalHTML = `
    <div class="modal fade" id="logoutModal" tabindex="-1" aria-labelledby="logoutModalLabel" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header border-0">
            <h5 class="modal-title" id="logoutModalLabel">
              <i class="fas fa-sign-out-alt me-2"></i>Confirmation de déconnexion
            </h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body text-center py-4">
            <div class="mb-3">
              <i class="fas fa-question-circle text-warning" style="font-size: 3rem;"></i>
            </div>
            <p class="mb-0">Êtes-vous sûr de vouloir vous déconnecter ?</p>
          </div>
          <div class="modal-footer border-0 justify-content-center">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
              <i class="fas fa-times me-2"></i>Annuler
            </button>
            <button type="button" class="btn btn-primary" id="confirmLogoutBtn">
              <i class="fas fa-sign-out-alt me-2"></i>Se déconnecter
            </button>
          </div>
        </div>
      </div>
    </div>
  `

  // Supprimer l'ancien modal s'il existe
  const existingModal = document.getElementById("logoutModal")
  if (existingModal) {
    existingModal.remove()
  }

  // Ajouter le modal au body
  document.body.insertAdjacentHTML("beforeend", modalHTML)

  // Afficher le modal
  const logoutModal = new bootstrap.Modal(document.getElementById("logoutModal"))
  logoutModal.show()

  // Gérer la confirmation de déconnexion
  document.getElementById("confirmLogoutBtn").addEventListener("click", () => {
    logoutModal.hide()
    logout()
  })

  // Nettoyer le modal après fermeture
  document.getElementById("logoutModal").addEventListener("hidden.bs.modal", function () {
    this.remove()/*Supprime le HTML+Nettoyage mémoire*/
  })
}

function logout() {
  localStorage.removeItem("currentUser")/*Supprime l’utilisateur connecté*/
  currentUser = null
  showNotification("Déconnexion réussie", "info")
  window.location.href = "index.html"/*baad decon toul yhezek page ondex*/
}

// page hotels//

function initHotelsPage() {/*Fonction appelée quand on est sur hotels.html*/
  displayHotels(hotelsData)
  setupFilters()/*Activé les filtres (ville, étoiles, tri)*/
}

// Afficher lista imtaa hotels
function displayHotels(hotels) {
  const container = document.getElementById("hotelsContainer")
  const noResults = document.getElementById("noResults")

  if (!container) return

  // Vider le conteneur
  container.innerHTML = ""

  // Si aucun résultat
  if (hotels.length === 0) {
    noResults.style.display = "block"/*Affiche le message “aucun résultat”*/
    updateResultsCount(0)
    return
  }

  noResults.style.display = "none"

  // Générer les cartes d'hôtels
  hotels.forEach((hotel) => {
    const hotelCard = createHotelCard(hotel)
    container.appendChild(hotelCard)
  })

  // Met à jour le nombre d’hôtels affichés
  updateResultsCount(hotels.length)
}

// Créer une carte d'hôtel
function createHotelCard(hotel) {
  const col = document.createElement("div")
  col.className = "col-lg-4 col-md-6"

  // Générer les étoiles
  const starsHTML = "⭐".repeat(hotel.stars)

  // Générer les équipements
  const amenitiesHTML = hotel.amenities
    .map((amenity) => `<span class="amenity-tag"><i class="fas fa-check"></i> ${amenity}</span>`)
    .join("")

  col.innerHTML = `
        <div class="hotel-card">
            <div class="hotel-image">
                <img src="${hotel.image}" alt="${hotel.name}">
                <div class="hotel-badge">
                    <i class="fas fa-star"></i> ${hotel.stars} étoiles
                </div>
                <button class="hotel-favorite" onclick="toggleFavoriteHotel(${hotel.id})">
                    <i class="far fa-heart"></i>
                </button>
            </div>
            <div class="hotel-content">
                <h3 class="hotel-name">${hotel.name}</h3>
                <p class="hotel-location">
                    <i class="fas fa-map-marker-alt"></i> ${hotel.location}
                </p>
                <p class="hotel-description">${hotel.description}</p>
                <div class="hotel-amenities">
                    ${amenitiesHTML}
                </div>
                <div class="hotel-footer">
                    <div class="hotel-price">
                        ${hotel.price}€ <span>/nuit</span>
                    </div>
                    <button class="btn btn-book" onclick="openBookingModal(${hotel.id})">
                        <i class="fas fa-calendar-check"></i> Réserver
                    </button>
                </div>
            </div>
        </div>
    `

  return col
}

// Configuration des filtres
function setupFilters() {
  const cityFilter = document.getElementById("cityFilter")
  const categoryFilter = document.getElementById("categoryFilter")
  const sortFilter = document.getElementById("sortFilter")

  if (!cityFilter || !categoryFilter || !sortFilter) return

  // Écouteurs d'événements sur les filtres
  cityFilter.addEventListener("change", applyFilters)
  categoryFilter.addEventListener("change", applyFilters)
  sortFilter.addEventListener("change", applyFilters)
}

// Appliquer les filtres
function applyFilters() {
  const cityFilter = document.getElementById("cityFilter").value
  const categoryFilter = document.getElementById("categoryFilter").value
  const sortFilter = document.getElementById("sortFilter").value

  // Filtrer les hôtels
  let filteredHotels = [...hotelsData]

  // Filtre par ville
  if (cityFilter !== "all") {
    filteredHotels = filteredHotels.filter((hotel) => hotel.city === cityFilter)
  }

  // Filtre par étoiles
  if (categoryFilter !== "all") {
    const stars = Number.parseInt(categoryFilter)
    filteredHotels = filteredHotels.filter((hotel) => hotel.stars === stars)
  }

  // Tri imta3 flous
  switch (sortFilter) {
    case "name":
      filteredHotels.sort((a, b) => a.name.localeCompare(b.name))
      break
    case "price-asc":
      filteredHotels.sort((a, b) => a.price - b.price)
      break
    case "price-desc":
      filteredHotels.sort((a, b) => b.price - a.price)
      break
    case "stars":
      filteredHotels.sort((a, b) => b.stars - a.stars)
      break
  }

  // Afficher les résultats
  displayHotels(filteredHotels)
}

// Mettre à jour le compteur de résultats
function updateResultsCount(count) {
  const badge = document.getElementById("resultsCount")
  if (badge) {
    badge.textContent = `${count} hôtel${count > 1 ? "s" : ""} trouvé${count > 1 ? "s" : ""}`
  }
}

// Basculer favori hôtel
function toggleFavoriteHotel(hotelId) {
  const favorites = getFavoriteHotels()
  const index = favorites.indexOf(hotelId)

  if (index > -1) {
    favorites.splice(index, 1)
    showNotification("Hôtel retiré des favoris", "info")
  } else {
    favorites.push(hotelId)
    showNotification("Hôtel ajouté aux favoris !", "success")
  }

  localStorage.setItem("favoriteHotels", JSON.stringify(favorites))

  // Mettre à jour l'icône
  updateFavoriteIcons()
}

// Récupérer les hôtels favoris
function getFavoriteHotels() {
  const favorites = localStorage.getItem("favoriteHotels")
  return favorites ? JSON.parse(favorites) : []
}

// Mettre à jour les icônes de favoris
function updateFavoriteIcons() {
  const favorites = getFavoriteHotels()
  document.querySelectorAll(".hotel-favorite").forEach((btn) => {
    const hotelId = Number.parseInt(btn.getAttribute("onclick").match(/\d+/)[0])
    const icon = btn.querySelector("i")

    if (favorites.includes(hotelId)) {
      icon.className = "fas fa-heart"
      btn.classList.add("active")
    } else {
      icon.className = "far fa-heart"
      btn.classList.remove("active")
    }
  })
}

function openBookingModal(hotelId) {/*Fonction appelée quand on clique sur Réserver*/
  // Vérifier si l'utilisateur est connecté
  if (!checkUserAuthentication()) {
    showNotification("Vous devez être connecté pour effectuer une réservation", "warning")
    setTimeout(() => {
      window.location.href = "login.html"
    }, 1500)
    return
  }

  const hotel = hotelsData.find((h) => h.id === hotelId)
  if (!hotel) return

  selectedHotelForBooking = hotel

  // Afficher les informations de l'hôtel
  const hotelInfo = document.getElementById("hotelBookingInfo")
  hotelInfo.innerHTML = `
    <div class="booking-hotel-info">
      <h6>${hotel.name}</h6>
      <p class="text-muted mb-1"><i class="fas fa-map-marker-alt"></i> ${hotel.location}</p>
      <p class="mb-0"><strong>${hotel.price}€</strong> par nuit</p>
    </div>
  `

  // Définir la date minimale (aujourd'hui)
  const today = new Date().toISOString().split("T")[0]
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const tomorrowStr = tomorrow.toISOString().split("T")[0]

  document.getElementById("checkInDate").min = today
  document.getElementById("checkInDate").value = today
  document.getElementById("checkOutDate").min = tomorrowStr
  document.getElementById("checkOutDate").value = tomorrowStr

  //  calculer le prix total
  document.getElementById("checkInDate").addEventListener("change", updateBookingSummary)
  document.getElementById("checkOutDate").addEventListener("change", updateBookingSummary)

  // Calculer le résumé initial
  updateBookingSummary()

  // Ouvrir le modal
  const modal = new bootstrap.Modal(document.getElementById("bookingModal"))
  modal.show()
}

function updateBookingSummary() {
  if (!selectedHotelForBooking) return

  const checkInDate = document.getElementById("checkInDate").value
  const checkOutDate = document.getElementById("checkOutDate").value

  if (!checkInDate || !checkOutDate) return

  const checkIn = new Date(checkInDate)
  const checkOut = new Date(checkOutDate)

  // Vérifier que la date de départ est après la date d'arrivée
  if (checkOut <= checkIn) {
    document.getElementById("numberOfNightsDisplay").textContent = "Date invalide"
    document.getElementById("totalPriceDisplay").textContent = "-"
    return
  }

  // Calculer le nombre de nuitées
  const timeDiff = checkOut - checkIn
  const numberOfNights = Math.ceil(timeDiff / (1000 * 60 * 60 * 24))

  // Afficher le nombre de nuitées
  document.getElementById("numberOfNightsDisplay").textContent =
    `${numberOfNights} nuitée${numberOfNights > 1 ? "s" : ""}`

  // Calculer le prix total
  const totalPrice = selectedHotelForBooking.price * numberOfNights
  document.getElementById("totalPriceDisplay").textContent = `${totalPrice}€`
}

function confirmBooking() {
  const form = document.getElementById("bookingForm")

  if (!form.checkValidity()) {
    form.classList.add("was-validated")
    return
  }

  if (!selectedHotelForBooking) return

  const checkInDate = document.getElementById("checkInDate").value
  const checkOutDate = document.getElementById("checkOutDate").value
  const numberOfGuests = Number.parseInt(document.getElementById("numberOfGuests").value)

  // Calculer le nombre de nuitées
  const checkIn = new Date(checkInDate)
  const checkOut = new Date(checkOutDate)
  const timeDiff = checkOut - checkIn
  const numberOfNights = Math.ceil(timeDiff / (1000 * 60 * 60 * 24))

  // Vérifier que les dates sont valides
  if (numberOfNights <= 0) {
    showNotification("La date de départ doit être après la date d'arrivée", "error")
    return
  }

  // Créer la réservation
  const reservation = {
    id: Date.now(),
    hotelId: selectedHotelForBooking.id,
    hotelName: selectedHotelForBooking.name,
    city: selectedHotelForBooking.city,
    price: selectedHotelForBooking.price,
    totalPrice: selectedHotelForBooking.price * numberOfNights,
    date: new Date().toISOString(),
    checkIn: checkInDate,
    checkOut: checkOutDate,
    numberOfNights: numberOfNights,
    numberOfGuests: numberOfGuests,
    status: "confirmed",
  }

  // Sauvegarder dans localStorage
  const reservations = getReservations()
  reservations.push(reservation)
  localStorage.setItem("reservations", JSON.stringify(reservations))

  // Fermer le modal
  const modal = bootstrap.Modal.getInstance(document.getElementById("bookingModal"))
  modal.hide()

  showNotification(`Réservation confirmée pour ${selectedHotelForBooking.name} !`, "success")

  // Réinitialiser
  selectedHotelForBooking = null
  form.reset()
  form.classList.remove("was-validated")
}


// PAGE GALERIE - Filtrage

function initGalleryPage() {
  setupGalleryFilters()
}

function setupGalleryFilters() {
  const filterButtons = document.querySelectorAll(".btn-filter")

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      // Retirer active de tous les boutons
      filterButtons.forEach((b) => b.classList.remove("active"))

      // Ajouter active au bouton cliqué
      this.classList.add("active")

      // Obtenir le filtre
      const filter = this.getAttribute("data-filter")

      // Filtrer les images
      filterGalleryImages(filter)
    })
  })
}

function filterGalleryImages(filter) {
  const galleryItems = document.querySelectorAll(".gallery-item")

  galleryItems.forEach((item) => {
    const category = item.getAttribute("data-category")

    if (filter === "all" || category === filter) {
      item.style.display = "block"
      // Animation d'apparition
      item.style.animation = "fadeInUp 0.5s ease-out"
    } else {
      item.style.display = "none"
    }
  })
}

// Ancienne fonction addToFavorites 
function addToFavorites(title, category) {
  const favorite = {
    id: Date.now(),
    title: title,
    category: category,
    date: new Date().toISOString(),
  }

  const favorites = getFavoriteImages()
  favorites.push(favorite)
  localStorage.setItem("favoriteImages", JSON.stringify(favorites))

  showNotification("Image ajoutée aux favoris !", "success")
}

function toggleImageFavorite(button) {
  const imageId = button.getAttribute("data-image-id")
  const title = button.getAttribute("data-title")
  const category = button.getAttribute("data-category")
  const icon = button.querySelector("i")

  const favorites = getFavoriteImages()
  const existingIndex = favorites.findIndex((fav) => fav.imageId === imageId)

  if (existingIndex > -1) {
    // Retirer des favoris
    favorites.splice(existingIndex, 1)
    icon.className = "far fa-heart"
    button.classList.remove("active")
    showNotification("Image retirée des favoris", "info")
  } else {
    // Ajouter aux favoris
    const favorite = {
      id: Date.now(),
      imageId: imageId,
      title: title,
      category: category,
      date: new Date().toISOString(),
    }
    favorites.push(favorite)
    icon.className = "fas fa-heart"
    button.classList.add("active")
    showNotification("Image ajoutée aux favoris !", "success")
  }

  localStorage.setItem("favoriteImages", JSON.stringify(favorites))
}

function initializeFavoriteButtons() {
  const favorites = getFavoriteImages()
  const favoriteIds = favorites.map((fav) => fav.imageId)

  document.querySelectorAll(".favorite-btn").forEach((button) => {
    const imageId = button.getAttribute("data-image-id")
    const icon = button.querySelector("i")

    if (favoriteIds.includes(imageId)) {
      icon.className = "fas fa-heart"
      button.classList.add("active")
    } else {
      icon.className = "far fa-heart"
      button.classList.remove("active")
    }
  })
}

// PAGE CONTACT - Validation Formulaire
function initContactForm() {
  const form = document.getElementById("contactForm")

  if (!form) return

  form.addEventListener("submit", (e) => {
    e.preventDefault()

    // Validation 
    if (!form.checkValidity()) {
      e.stopPropagation()
      form.classList.add("was-validated")
      return
    }

    // Validation personnalisée
    const message = document.getElementById("message").value
    if (message.length < 10) {
      document.getElementById("message").setCustomValidity("Le message doit contenir au moins 10 caractères.")
      form.classList.add("was-validated")
      return
    }

    // Si tout est valide
    handleContactFormSubmit(form)
  })

  // Réinitialiser la validation personnalisée lors de la saisie
  document.getElementById("message").addEventListener("input", function () {
    this.setCustomValidity("")
  })

  const phoneInput = document.getElementById("phone")
  if (phoneInput) {
    phoneInput.addEventListener("input", function (e) {
      // Permet uniquement les chiffres, espaces, +, -, et parenthèses
      const value = this.value

      // Supprimer tous les caractères non autorisés
      const cleaned = value.replace(/[^0-9+\s\-()]/g, "")

      // Si la valeur a changé (caractères invalides supprimés)
      if (value !== cleaned) {
        this.value = cleaned

        // Afficher un feedback visuel temporaire
        this.classList.add("is-invalid")
        setTimeout(() => {
          if (this.value.match(/^[0-9+\s\-()]*$/)) {
            this.classList.remove("is-invalid")
          }
        }, 1000)
      }
    })

    // Validation au blur
    phoneInput.addEventListener("blur", function () {
      if (this.value && !this.value.match(/^[0-9+\s\-()]+$/)) {
        this.setCustomValidity("Veuillez entrer uniquement des chiffres")
      } else {
        this.setCustomValidity("")
      }
    })
  }
}

function handleContactFormSubmit(form) {
  // Récupérer les données
  const formData = {
    firstName: document.getElementById("firstName").value,
    lastName: document.getElementById("lastName").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    subject: document.getElementById("subject").value,
    message: document.getElementById("message").value,
    date: new Date().toISOString(),
  }

  // Simuler l'envoi 
  console.log("Formulaire de contact soumis:", formData)

  // Afficher le message de succès
  document.getElementById("successMessage").style.display = "block"

  // Réinitialiser le formulaire
  form.reset()
  form.classList.remove("was-validated")

  // Masquer le message après 5 secondes
  setTimeout(() => {
    document.getElementById("successMessage").style.display = "none"
  }, 5000)

  // Scroll vers le message
  document.getElementById("successMessage").scrollIntoView({ behavior: "smooth" })
}
// PAGE LOGIN - Authentification

function initAuthForms() {
  const loginForm = document.getElementById("loginFormElement")
  const registerForm = document.getElementById("registerFormElement")

  if (loginForm) {
    loginForm.addEventListener("submit", handleLogin)
  }

  if (registerForm) {
    registerForm.addEventListener("submit", handleRegister)

    const passwordInput = document.getElementById("registerPassword")
    if (passwordInput) {
      passwordInput.addEventListener("input", checkPasswordStrength)
    }
  }
}

function checkPasswordStrength() {
  const password = document.getElementById("registerPassword").value
  const strengthBar = document.getElementById("passwordStrength")
  const strengthText = document.getElementById("passwordStrengthText")

  let strength = 0
  let strengthLabel = ""
  let strengthColor = ""

  if (password.length >= 6) strength += 20
  if (password.length >= 8) strength += 20
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength += 20
  if (/[0-9]/.test(password)) strength += 20
  if (/[^a-zA-Z0-9]/.test(password)) strength += 20

  if (strength < 40) {
    strengthLabel = "Faible"
    strengthColor = "bg-danger"
  } else if (strength < 60) {
    strengthLabel = "Moyen"
    strengthColor = "bg-warning"
  } else if (strength < 80) {
    strengthLabel = "Bon"
    strengthColor = "bg-info"
  } else {
    strengthLabel = "Excellent"
    strengthColor = "bg-success"
  }

  strengthBar.style.width = strength + "%"
  strengthBar.className = "progress-bar " + strengthColor
  strengthText.textContent = strengthLabel
}

function handleLogin(e) {
  e.preventDefault()

  const form = e.target

  if (!form.checkValidity()) {
    e.stopPropagation()
    form.classList.add("was-validated")
    return
  }

  const email = document.getElementById("loginEmail").value
  const password = document.getElementById("loginPassword").value

  const users = JSON.parse(localStorage.getItem("registeredUsers") || "[]")
  const user = users.find((u) => u.email === email && u.password === password)

  if (!user) {
    showNotification("Email ou mot de passe incorrect", "error")
    return
  }

  localStorage.setItem("currentUser", JSON.stringify(user))
  currentUser = user

  showNotification(`Connexion réussie ! Bienvenue ${user.firstName} !`, "success")

  setTimeout(() => {
    window.location.href = "index.html"
  }, 1500)
}

function handleRegister(e) {
  e.preventDefault()

  const form = e.target

  if (!form.checkValidity()) {
    e.stopPropagation()
    form.classList.add("was-validated")
    return
  }

  // Vérifier que les mots de passe correspondent
  const password = document.getElementById("registerPassword").value
  const confirmPassword = document.getElementById("registerConfirmPassword").value

  if (password !== confirmPassword) {
    document.getElementById("registerConfirmPassword").setCustomValidity("Les mots de passe ne correspondent pas.")
    form.classList.add("was-validated")
    return
  }

  // Récupérer les données
  const userData = {
    id: Date.now(),
    firstName: document.getElementById("registerFirstName").value,
    lastName: document.getElementById("registerLastName").value,
    email: document.getElementById("registerEmail").value,
    phone: document.getElementById("registerPhone").value,
    password: password,
    registeredAt: new Date().toISOString(),
  }

  const users = JSON.parse(localStorage.getItem("registeredUsers") || "[]")
  if (users.find((u) => u.email === userData.email)) {
    showNotification("Cet email est déjà utilisé", "error")
    return
  }

  users.push(userData)
  localStorage.setItem("registeredUsers", JSON.stringify(users))

  showNotification("Inscription réussie ! Vous pouvez maintenant vous connecter.", "success")

  setTimeout(() => {
    switchToLogin(null)
  }, 2000)
}

// Basculer vers inscription
function switchToRegister(e) {
  if (e) e.preventDefault()
  document.getElementById("loginForm").style.display = "none"
  document.getElementById("registerForm").style.display = "block"
}

// Basculer vers connexion
function switchToLogin(e) {
  if (e) e.preventDefault()
  document.getElementById("registerForm").style.display = "none"
  document.getElementById("loginForm").style.display = "block"
}

// PAGE HISTORIQUE

function initHistoriquePage() {
  displayReservations()
  displayFavoriteHotels()
  displayFavoriteImages()
}

function displayReservations() {
  const container = document.getElementById("reservationsList")
  const noResults = document.getElementById("noReservations")

  if (!container || !noResults) return

  const reservations = getReservations()

  if (reservations.length === 0) {
    container.style.display = "none"
    noResults.style.display = "block"
    return
  }

  container.style.display = "block"
  noResults.style.display = "none"
  container.innerHTML = ""

  reservations.reverse().forEach((reservation) => {
    const card = document.createElement("div")
    card.className = "reservation-card"

    const statusClass = `status-${reservation.status}`
    const statusText =
      reservation.status === "confirmed" ? "Confirmée" : reservation.status === "pending" ? "En attente" : "Annulée"

    card.innerHTML = `
            <div class="reservation-header">
                <h5 class="reservation-hotel">${reservation.hotelName}</h5>
                <span class="reservation-status ${statusClass}">${statusText}</span>
            </div>
            <div class="reservation-details">
                <div class="detail-item">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${reservation.city}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-calendar-check"></i>
                    <span>Arrivée: ${formatDate(reservation.checkIn)}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-calendar-times"></i>
                    <span>Départ: ${formatDate(reservation.checkOut)}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-moon"></i>
                    <span>${reservation.numberOfNights || 1} nuitée${(reservation.numberOfNights || 1) > 1 ? "s" : ""}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-users"></i>
                    <span>${reservation.numberOfGuests || 1} personne${(reservation.numberOfGuests || 1) > 1 ? "s" : ""}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-euro-sign"></i>
                    <span>Prix total: ${reservation.totalPrice || reservation.price}€</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-info-circle"></i>
                    <span>
                      <span class="badge ${reservation.status === "confirmed" ? "bg-success" : "bg-warning"}">
                        ${reservation.status === "confirmed" ? "Confirmée" : "En attente"}
                      </span>
                    </span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-clock"></i>
                    <span>${formatDate(reservation.date)}</span>
                </div>
            </div>
            <div class="reservation-actions">
                <button class="btn btn-sm btn-outline-primary" onclick="viewReservationDetails(${reservation.id})">
                    <i class="fas fa-eye"></i> Détails
                </button>
                <button class="btn btn-sm btn-outline-danger" onclick="cancelReservation(${reservation.id})">
                    <i class="fas fa-times"></i> Annuler
                </button>
            </div>
        `

    container.appendChild(card)
  })
}

function displayFavoriteHotels() {
  const container = document.getElementById("favoritesHotelsList")
  const noResults = document.getElementById("noFavoritesHotels")

  if (!container || !noResults) return

  const favorites = getFavoriteHotels()

  if (favorites.length === 0) {
    container.style.display = "none"
    noResults.style.display = "block"
    return
  }

  container.style.display = "flex"
  noResults.style.display = "none"
  container.innerHTML = ""

  favorites.forEach((hotelId) => {
    const hotel = hotelsData.find((h) => h.id === hotelId)
    if (hotel) {
      const card = createHotelCard(hotel)
      container.appendChild(card)
    }
  })
}

function displayFavoriteImages() {
  const container = document.getElementById("favoritesImagesList")
  const noResults = document.getElementById("noFavoritesImages")

  if (!container || !noResults) return

  const favorites = getFavoriteImages()

  if (favorites.length === 0) {
    container.style.display = "none"
    noResults.style.display = "block"
    return
  }

  container.style.display = "grid"
  noResults.style.display = "none"
  container.innerHTML = ""

  favorites.forEach((fav) => {
    const item = document.createElement("div")
    item.className = "gallery-item"
    item.innerHTML = `
            <img src="${fav.url}" alt="${fav.title}">
            <div class="gallery-overlay">
                <div class="gallery-info">
                    <h4>${fav.title}</h4>
                    <p><i class="fas fa-tag"></i> ${fav.category}</p>
                    <button class="btn btn-sm btn-danger" onclick="removeFavoriteImage(${fav.id})">
                        <i class="fas fa-trash"></i> Retirer
                    </button>
                </div>
            </div>
        `
    container.appendChild(item)
  })
}


function removeFavoriteImage(id) {
  let favorites = getFavoriteImages()
  favorites = favorites.filter((fav) => fav.id !== id)
  localStorage.setItem("favoriteImages", JSON.stringify(favorites))
  displayFavoriteImages()
  showNotification("Image retirée des favoris", "info")
}

function cancelReservation(reservationId) {
  //  confirmation d'annulation
  const modalHTML = `
    <div class="modal fade" id="cancelReservationModal" tabindex="-1">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header border-0">
            <h5 class="modal-title">
              <i class="fas fa-exclamation-triangle text-warning"></i> Confirmer l'annulation
            </h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body text-center py-4">
            <i class="fas fa-calendar-times fa-3x text-danger mb-3"></i>
            <h5>Annuler cette réservation ?</h5>
            <p class="text-muted">Cette action est irréversible. Êtes-vous sûr de vouloir annuler cette réservation ?</p>
          </div>
          <div class="modal-footer border-0 justify-content-center">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
              <i class="fas fa-times"></i> Non, garder
            </button>
            <button type="button" class="btn btn-danger" id="confirmCancelBtn">
              <i class="fas fa-check"></i> Oui, annuler
            </button>
          </div>
        </div>
      </div>
    </div>
  `

  // Supprimer les anciens modals s'ils existent
  const existingModal = document.getElementById("cancelReservationModal")
  if (existingModal) {
    existingModal.remove()
  }

  // Ajouter le modal au DOM
  document.body.insertAdjacentHTML("beforeend", modalHTML)

  // Afficher le modal
  const modal = new bootstrap.Modal(document.getElementById("cancelReservationModal"))
  modal.show()

  // Gérer la confirmation
  document.getElementById("confirmCancelBtn").addEventListener("click", () => {
    // Récupérer les réservations
    let reservations = getReservations()

    // Supprimer la réservation
    reservations = reservations.filter((r) => r.id !== reservationId)

    // Sauvegarder dans localStorage
    localStorage.setItem("reservations", JSON.stringify(reservations))

    // Fermer le modal
    modal.hide()

    // Rafraîchir l'affichage
    displayReservations()

    // Afficher notification
    showNotification("Réservation annulée avec succès", "info")
  })

  // Nettoyer le modal après fermeture
  document.getElementById("cancelReservationModal").addEventListener("hidden.bs.modal", function () {
    this.remove()
  })
}

function viewReservationDetails(reservationId) {
  const reservations = getReservations()
  const reservation = reservations.find((r) => r.id === reservationId)

  if (!reservation) {
    showNotification("Réservation introuvable", "error")
    return
  }

  // Créer et afficher un modal Bootstrap avec les détails
  const modalHTML = `
    <div class="modal fade" id="reservationDetailsModal" tabindex="-1">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header bg-primary text-white">
            <h5 class="modal-title">
              <i class="fas fa-info-circle"></i> Détails de la Réservation
            </h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <div class="reservation-details-modal">
              <div class="detail-row">
                <span class="detail-label"><i class="fas fa-hotel"></i> Hôtel:</span>
                <span class="detail-value">${reservation.hotelName}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label"><i class="fas fa-map-marker-alt"></i> Ville:</span>
                <span class="detail-value">${reservation.city}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label"><i class="fas fa-calendar-check"></i> Date d'arrivée:</span>
                <span class="detail-value">${formatDate(reservation.checkIn)}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label"><i class="fas fa-calendar-times"></i> Date de départ:</span>
                <span class="detail-value">${formatDate(reservation.checkOut)}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label"><i class="fas fa-moon"></i> Nuitées:</span>
                <span class="detail-value">${reservation.numberOfNights || 1} nuit${(reservation.numberOfNights || 1) > 1 ? "s" : ""}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label"><i class="fas fa-users"></i> Nombre de personnes:</span>
                <span class="detail-value">${reservation.numberOfGuests || 1} personne${(reservation.numberOfGuests || 1) > 1 ? "s" : ""}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label"><i class="fas fa-euro-sign"></i> Prix par nuit:</span>
                <span class="detail-value">${reservation.price}€</span>
              </div>
              <div class="detail-row highlight">
                <span class="detail-label"><i class="fas fa-calculator"></i> Prix total:</span>
                <span class="detail-value fw-bold">${reservation.totalPrice || reservation.price}€</span>
              </div>
              <div class="detail-row">
                <span class="detail-label"><i class="fas fa-info-circle"></i> Statut:</span>
                <span class="detail-value">
                  <span class="badge ${reservation.status === "confirmed" ? "bg-success" : "bg-warning"}">
                    ${reservation.status === "confirmed" ? "Confirmée" : "En attente"}
                  </span>
                </span>
              </div>
              <div class="detail-row">
                <span class="detail-label"><i class="fas fa-clock"></i> Date de réservation:</span>
                <span class="detail-value">${formatDate(reservation.date)}</span>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
              <i class="fas fa-times"></i> Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  `

  // Supprimer l'ancien modal s'il existe
  const oldModal = document.getElementById("reservationDetailsModal")
  if (oldModal) {
    oldModal.remove()
  }

  // Ajouter le nouveau modal au DOM
  document.body.insertAdjacentHTML("beforeend", modalHTML)

  // Afficher le modal
  const modal = new bootstrap.Modal(document.getElementById("reservationDetailsModal"))
  modal.show()

  // Nettoyer après fermeture
  document.getElementById("reservationDetailsModal").addEventListener("hidden.bs.modal", function () {
    this.remove()
  })
}

// D'autres fonctions//

// Formater une date
function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

// Afficher une notification
function showNotification(message, type = "info") {
  // Créer l'élément de notification
  const notification = document.createElement("div")
  notification.className = `alert alert-${type === "success" ? "success" : type === "error" ? "danger" : "info"} notification-toast`
  notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        animation: slideInRight 0.3s ease-out;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `

  notification.innerHTML = `
        <i class="fas fa-${type === "success" ? "check-circle" : type === "error" ? "times-circle" : "info-circle"}"></i>
        ${message}
    `

  document.body.appendChild(notification)

  // Retirer après 3 secondes
  setTimeout(() => {
    notification.style.animation = "slideOutRight 0.3s ease-out"
    setTimeout(() => {
      notification.remove()
    }, 300)
  }, 3000)
}

// Animations au scroll
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -100px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  // Observer tous les éléments avec animation
  document.querySelectorAll(".feature-card, .destination-card, .city-card, .hotel-card").forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(30px)"
    el.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out"
    observer.observe(el)
  })
}

// Ajouter les animations CSS manquantes
const style = document.createElement("style")
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`
document.head.appendChild(style)

// Function to get reservations from localStorage
function getReservations() {
  const reservations = localStorage.getItem("reservations")
  return reservations ? JSON.parse(reservations) : []
}

// Function to get favorite images from localStorage
function getFavoriteImages() {
  const favorites = localStorage.getItem("favoriteImages")
  return favorites ? JSON.parse(favorites) : []
}
