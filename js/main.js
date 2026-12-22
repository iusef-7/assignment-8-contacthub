// CRUDS
var image = document.getElementById("photoInput")
var namee = document.getElementById("fullName")
var phone = document.getElementById("phoneNumber")
var email = document.getElementById("emailAddress")
var address = document.getElementById("address")
var group = document.getElementById("group")
var notes = document.getElementById("notes")
var favorite = document.getElementById("isFavorite")
var search = document.getElementById("searchInput")
var emergency = document.getElementById("isEmergency")
var addButton = document.getElementById("saveContactBtn")
var updateButton = document.getElementById("updateContactBtn")
var currentIndex
var allFavorite = 0
var allEmergency = 0
var contactList = []



if (localStorage.getItem("allContacts") != null) {
  contactList = JSON.parse(localStorage.getItem("allContacts"))
  displayContacts(contactList)
  addToFavorite()
  addToEmergency()
}

function addContact() {
  if (nameValidate() && phoneValidate() && emailValidation() &&
    addressValidation() && groupValidation() && notesValidation() && favEmerValidation()) {
    var contact = {
      userName: namee.value,
      userPhone: phone.value,
      userEmail: email.value,
      userAddress: address.value,
      userGroup: group.value,
      userNotes: notes.value,
      favoriteSection: favorite.checked,
      emergencySection: emergency.checked,
      userImage: image.files[0] ? image.files[0].name : "blue-circle-with-white-user_78370-4707.jpg"
    }
    contactList.push(contact)
    localStorage.setItem("allContacts", JSON.stringify(contactList))
    clearInputs()
    displayContacts(contactList)
    bootstrap.Modal.getOrCreateInstance(document.getElementById("addContactModal")).hide()
    addToFavorite()
    addToEmergency()
  }
  else (
    window.alert("there is some thing wrong")
  )
}

function clearInputs() {
  image.value = ""
  namee.value = ""
  phone.value = ""
  email.value = ""
  address.value = ""
  group.value = ""
  notes.value = ""
  favorite.checked = false
  emergency.checked = false
}

function displayContacts(array) {
  var box = ""
  for (var i = 0; i < array.length; i++) {
    var contact = `
    <div class="col-md-6">
                  <div class="contact-card">
                    <div class="contact-header">
                      <div class="contact-avatar bg-danger">
                        <img src="./images/${array[i].userImage}" alt="">
                      </div>
                      <div class="contact-info">
                        <h4>${array[i].userName}</h4>
                      </div>
                    </div>
                    <div class="contact-details">
                      <div class="contact-detail phone">
                        <i class="fas fa-phone"></i>
                        <span>${array[i].userPhone}</span>
                      </div>
                      <div class="contact-detail email">
                        <i class="fas fa-envelope"></i>
                        <span>${array[i].userEmail}</span>
                      </div>
                      <div class="contact-detail address">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${array[i].userAddress}</span>
                      </div>
                    </div>
                    <div class="contact-tags">
                      <span class="tag ${array[i].userGroup}">${array[i].userGroup}</span>
                    </div>
                    <div class="contact-actions">
                      <button class="contact-action call" title="Call">
                        <a href="tel:+${array[i].userPhone}"><i class="fas fa-phone"></i></a>
                      </button>
                      <button class="contact-action email" title="Email">
                        <a href="mailto:${array[i].userEmail}"><i class="fas fa-envelope"></i></a>
                      </button>
                      <button class="contact-action favorite" title="Favorite">
                        ${contactList[i].favoriteSection ? '<i class="fas fa-star text-warning"></i>' : '<i class="far fa-star"></i>'}
                      </button>
                      <button class="contact-action emergency" title="Emergency">
                        ${contactList[i].emergencySection ? '<i class="fas fa-heart text-danger"></i>' : '<i class="far fa-heart"></i>'}
                      </button>
                      <button class="contact-action" title="Edit" onclick="getProductToUpdate(${i})">
                        <i class="fas fa-edit"></i>
                      </button>
                      <button class="contact-action delete" title="Delete" onclick="deleteContact(${i})">
                        <i class="fas fa-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
    `
    box += contact
  }
  document.getElementById("rowData").innerHTML = box
  addToFavorite()
  addToEmergency()
  totalContacts()
  totalFavorits()
  totalEmergency()
}

function getProductToUpdate(index) {
  currentIndex = index
  bootstrap.Modal.getOrCreateInstance(document.getElementById("addContactModal")).show()
  addButton.classList.add("d-none")
  updateButton.classList.remove("d-none")
  namee.value = contactList[index].userName
  image.files[0].name = contactList[index].userImage
  phone.value = contactList[index].userPhone
  email.value = contactList[index].userEmail
  address.value = contactList[index].userAddress
  group.value = contactList[index].userGroup
  notes.value = contactList[index].userNotes
  favorite.checked = contactList[index].favoriteSection
  emergency.checked = contactList[index].emergencySection
}

function update() {
  updateButton.classList.add("d-none")
  addButton.classList.remove("d-none")
  bootstrap.Modal.getOrCreateInstance(document.getElementById("addContactModal")).hide()
  contactList[currentIndex].userName = namee.value
  contactList[currentIndex].userImage = image.files[0].name
  contactList[currentIndex].userPhone = phone.value
  contactList[currentIndex].userEmail = email.value
  contactList[currentIndex].userAddress = address.value
  contactList[currentIndex].userGroup = group.value
  contactList[currentIndex].userNotes = notes.value
  contactList[currentIndex].favoriteSection = favorite.checked
  contactList[currentIndex].emergencySection = emergency.checked
  displayContacts(contactList)
  localStorage.setItem("allContacts", JSON.stringify(contactList))
  addToEmergency()
  addToFavorite()
  totalEmergency()
  totalFavorits()
  totalContacts()
}

function deleteContact(index) {
  contactList.splice(index, 1)
  localStorage.setItem("allContacts", contactList)
  localStorage.setItem("allContacts", JSON.stringify(contactList))
  displayContacts(contactList)
  addToFavorite()
  addToEmergency()
  totalEmergency()
  totalFavorits()
  totalContacts()
}

function searchContacts() {
  var q = (search.value || "").trim().toLowerCase()
  var results = []

  for (var i = 0; i < contactList.length; i++) {
    var name = (contactList[i].userName || "").toString().toLowerCase()
    var phone = (contactList[i].userPhone || "").toString().toLowerCase()
    var emailVal = (contactList[i].userEmail || "").toString().toLowerCase()

    if (name.includes(q) || phone.includes(q) || emailVal.includes(q)) {
      results.push(contactList[i])
    }
  }

  displayContacts(results)
}


function addToFavorite() {
  var box = ""
  allFavorite = 0
  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].favoriteSection) {
      box += `
              <div class="sidebar-contact-card">
                <div class="sidebar-contact-avatar" style="background: #3b82f6">
                  <img src="./images/${contactList[i].userImage}" alt="">
                </div>
                <div class="sidebar-contact-info">
                  <h5>${contactList[i].userName}</h5>
                  <p><a href="tel:+${contactList[i].userPhone}">${contactList[i].userPhone}</a></p>
                </div>
                <button class="sidebar-call-btn favorites-call">
                  <i class="fas fa-phone"></i>
                </button>
              </div>
      `
      allFavorite++
    }
  }
  document.getElementById("favoritesList").innerHTML = box
}


function addToEmergency() {
  var box = ""
  allEmergency = 0
  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].emergencySection) {
      box += `
              <div class="sidebar-contact-card">
                <div class="sidebar-contact-avatar" style="background: #3b82f6">
                  <img src="./images/${contactList[i].userImage}" alt="">
                </div>
                <div class="sidebar-contact-info">
                  <h5>${contactList[i].userName}</h5>
                  <p><a href="tel:+${contactList[i].userPhone}">${contactList[i].userPhone}</a></p>
                </div>
                <button class="sidebar-call-btn favorites-call">
                  <i class="fas fa-phone"></i>
                </button>
              </div>
      `
      allEmergency++
    }
  }
  document.getElementById("emergencyList").innerHTML = box
}


function totalContacts() {
  var total = 0
  for (var i = 0; i < contactList.length; i++) {
    total++
  }
  document.getElementById("totalContacts").innerHTML = total
}
function totalFavorits() {
  document.getElementById("favoritesCount").innerHTML = allFavorite
}
function totalEmergency() {
  document.getElementById("emergencyCount").innerHTML = allEmergency
}

function nameValidate() {
  var nameMsg = document.getElementById("nameI")
  var nameRegex = /^[A-Za-z ]{3,}$/
  if (nameRegex.test(namee.value.trim())) {
    nameMsg.classList.add("d-none")
    return true
  } else {
    nameMsg.classList.remove("d-none")
    return false
  }
}

function phoneValidate() {
  var phoneMsg = document.getElementById("phoneI")
  var phoneRegex = /^01[0125]\d{8}$/
  if (phoneRegex.test(phone.value)) {
    phoneMsg.classList.add("d-none")
    return true
  } else {
    phoneMsg.classList.remove("d-none")
    return false
  }
}

function emailValidation() {
  emailMsg = document.getElementById("emailI")
  var emailRegex = /^\w{5,}@gmail.com$/
  if (emailRegex.test(email.value)) {
    emailMsg.classList.add("d-none")
    return true
  } else {
    emailMsg.classList.remove("d-none")
    return false
  }
}

function addressValidation() {
  var addressRegex = /^\w{5,}$/
  var addressMsg = document.getElementById("addressI")
  if (addressRegex.test(address.value)) {
    addressMsg.classList.add("d-none")
    return true
  } else {
    addressMsg.classList.remove("d-none")
    return false
  }
}
function groupValidation() {
  var groupMsg = document.getElementById("groupI")
  var groupRegex = /^(family||friends||work||school||other)$/
  if (groupRegex.test(group.value)) {
    groupMsg.classList.add("d-none")
    return true
  } else {
    groupMsg.classList.remove("d-none")
    return false
  }
}

function notesValidation() {
  var notesRegex = /^\w{5,}$/m
  var notesMsg = document.getElementById("notesI")
  if (notesRegex.test(notes.value)) {
    notesMsg.classList.add("d-none")
    return true
  } else {
    notesMsg.classList.remove("d-none")
    return false
  }
}
function favEmerValidation() {
  var statusMsg = document.getElementById("statusI")
  if (favorite.checked || emergency.checked) {
    statusMsg.classList.add("d-none")
    return true
  } else {
    statusMsg.classList.remove("d-none")
    return false
  }
}