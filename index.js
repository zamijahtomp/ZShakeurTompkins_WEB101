// // Create animations variable to use for any function with animations
// let animations = true;

// /*** Dark Mode ***
  
//   Purpose:
//   - Use this starter code to add a dark mode feature to your website.

//   When To Modify:
//   - [ ] Project 5 (REQUIRED FEATURE) 
//   - [ ] Any time after
// ***/

// // Step 1: Select the theme button
// let themeButton = document.getElementById("theme-button");

// // Step 2: Write the callback function
// const toggleDarkMode = () => {
//     document.body.classList.toggle("dark-mode");
//     // This section will run whenever the button is clicked
// }

// // Step 3: Register a 'click' event listener for the theme button,
// //             and tell it to use toggleDarkMode as its callback function
// themeButton.addEventListener("click", toggleDarkMode);

// /*** Form Handling [ADDED IN UNIT 6]
  
//   Purpose:
//   - When the user submits the RSVP form, the name and state they 
//     entered should be added to the list of participants.

//   When To Modify:
//   - [ ] Project 6 (REQUIRED FEATURE)
//   - [ ] Project 6 (STRETCH FEATURE) 
//   - [ ] Project 7 (REQUIRED FEATURE)
//   - [ ] Project 9 (REQUIRED FEATURE)
//   - [ ] Any time between / after
// ***/

// // Step 1: Add your query for the submit RSVP button here
// const rsvpButton = document.getElementById("rsvp-button");
// // const Name = document.getElementById("name");
// // const Email = document.getElementById("email");
// // const Hometown = document.getElementById("hometown");
// const confirmation = document.querySelector(".rsvp-participants");
// const rsvpCount = document.getElementById("rsvp-count");
// let count = 3;

// const addParticipant = (event, person) => {
//     // Step 2: Write your code to manipulate the DOM here
//     const message = "🎟️ " + person.name + " from " + person.hometown + " has RSVP'd."
//     const newEntry = document.createElement("p"); // Create a new container
//     newEntry.textContent = message;                 // Set the message
//     confirmation.appendChild(newEntry);             // Add it to the list

//     rsvpCount.remove();
//     count = count + 1;
//     const newCounter = document.createElement("p");
//     newCounter.id = "rsvp-count"; // This sets the ID
//     newCounter.textContent = "⭐ " + count + " people have RSVP'd to this event!";
//     confirmation.appendChild(newCounter);

//     event.preventDefault();
// }

// /*** Form Validation ***
  
//   Purpose:
//   - Prevents invalid form submissions from being added to the list of participants.

//   When To Modify:
//   - [ ] Project 7 (REQUIRED FEATURE)
//   - [ ] Project 7 (STRETCH FEATURE)
//   - [ ] Project 9 (REQUIRED FEATURE)
//   - [ ] Any time between / after
// ***/

// // Step 1: We actually don't need to select the form button again -- we already did it in the RSVP code above.

// // Step 2: Write the callback function
// const validateForm = (event) => {

//   let containsErrors = false;

//   var rsvpInputs = document.getElementById("rsvp-form").elements;

//   let person = {
//   name: rsvpInputs[0].value, // accesses and saves value of first input
//   email: rsvpInputs[1].value,
//   hometown: rsvpInputs[2].value
//   }

//   if (person.name.length < 2) {
//       containsErrors = true;
//       rsvpInputs[0].classList.add("error");
//   } else {
//       rsvpInputs[0].classList.remove("error");
//   }

//   if (person.email.length < 2) {
//       containsErrors = true;
//       rsvpInputs[1].classList.add("error");
//   } else {
//       rsvpInputs[1].classList.remove("error");
//   }

//   if (person.hometown.length < 2) {
//       containsErrors = true;
//       rsvpInputs[2].classList.add("error");
//   } else {
//       rsvpInputs[2].classList.remove("error");
//   }

//   // Check if the email input value does NOT include '@'
//   if (!person.email.includes("@") || !person.email.endsWith(".com")) {
//     containsErrors = true;
//     rsvpInputs[1].classList.add("error");
//   } else {
//     rsvpInputs[1].classList.remove("error");
//   }

//   // If no errors, call addParticipant() and clear fields
//   if (containsErrors == false) {
//     addParticipant(event, person);
//     toggleModal(person)
//     for (let j = 0; j < rsvpInputs.length; j++) {
//       // Only validate text inputs, skip the submit button
//       if (rsvpInputs[j].type === "text") {
//           rsvpInputs[j].value = "";
//       }
//     }
//   }
// }

// // Step 3: Replace the form button's event listener with a new one that calls validateForm()
// rsvpButton.addEventListener("click", validateForm);
// /*** Animations [PLACEHOLDER] [ADDED IN UNIT 8] ***/
// /*** Modal ***
  
//   Purpose:
//   - Use this starter code to add a pop-up modal to your website.

//   When To Modify:
//   - [ ] Project 9 (REQUIRED FEATURE)
//   - [ ] Project 9 (STRETCH FEATURE)
//   - [ ] Any time after
// ***/
// let modal = document.getElementById("success-modal");
// const toggleModal = (person) => {
//     let modalContent = document.getElementById("modal-text");
    
//     // Update modal display to flex
//     modal.style.display = "flex";

//     // Update modal text to personalized message
//     const message = "🙌🏾Thank's for RSVPing, " + person.name + "! We can't wait to see you at the event!🎉"
//     modalContent.textContent = message;     // Set the message


//     // Set modal timeout to 5 seconds
//     // setTimeout(() => {
//     //     modal.style.display = 'none';
//     //     clearInterval(intervalId);
//     // }, 5000);
// }

// // TODO: animation variables and animateImage() function
// let rotateFactor = 0;
// let modalImage = document.querySelector("#modal-item img");

// const animateImage = () => {
//   // if (rotateFactor === 0) {
//   //   rotateFactor = -10;
//   // } else {
//   //   rotateFactor = 0;
//   // }
//   rotateFactor = rotateFactor === 0 ? -10 : 0;
//   modalImage.style.transform = `rotate(${rotateFactor}deg)`;
// }

// /***Modal***/
// if (animations === true) {
//   let intervalId = setInterval(animateImage, 500);
//   let modalButton = document.getElementById("modal-button");

//   const closeModal = () => {

//     modal.style.display = "none";

//     clearInterval(intervalId);
//   }


//   modalButton.addEventListener("click", closeModal);
// }

// /***Reduce Motion Button***/
// let motionButton = document.getElementById("motion-button");

// const reduceMotion = () => {
//   animations = false;
// }

// motionButton.addEventListener("click", reduceMotion);

//   // TODO: Loop through all inputs
//   // for (let j = 0; j < rsvpInputs.length; j++) {
//   //   // TODO: Inside loop, validate the value of each input
//   //   // Only validate text inputs, skip the submit button
//   //   if (rsvpInputs[j].type === "text") {
//   //       if (rsvpInputs[j].value.length < 2) {
//   //           containsErrors = true;
//   //           rsvpInputs[j].classList.add("error");
//   //       } else {
//   //           rsvpInputs[j].classList.remove("error");
//   //       }
//   //   }
//   // }

/* =========================================
   1. GLOBAL STATE & DOM SELECTIONS
   (Declare all your "tools" first)
   ========================================= */
let animations = true;
let rotateFactor = 0;
let count = 3;
let intervalId;

// Theme & Navigation
const themeButton = document.getElementById("theme-button");
const motionButton = document.getElementById("motion-button");

// Form Elements
const rsvpButton = document.getElementById("rsvp-button");
const rsvpForm = document.getElementById("rsvp-form");
const confirmationArea = document.querySelector(".rsvp-participants");
const rsvpCountDisplay = document.getElementById("rsvp-count");

// Modal Elements
const modal = document.getElementById("success-modal");
const modalButton = document.getElementById("modal-button");
const modalText = document.getElementById("modal-text");
const modalImage = document.querySelector("#modal-item img");

/* =========================================
   2. THEME & MOTION LOGIC
   ========================================= */
const toggleDarkMode = () => {
    document.body.classList.toggle("dark-mode");
};

const reduceMotion = () => {
    animations = false;
    if (intervalId) {
        clearInterval(intervalId);
        // Reset the image so it's not stuck tilted
        if (modalImage) modalImage.style.transform = `rotate(0deg)`;
    }
};

/* =========================================
   3. ANIMATION LOGIC
   ========================================= */
const animateImage = () => {
    if (animations && modalImage) {
        rotateFactor = rotateFactor === 0 ? -10 : 0;
        modalImage.style.transform = `rotate(${rotateFactor}deg)`;
    }
};

// Start the animation engine
intervalId = setInterval(animateImage, 500);

/* =========================================
   4. FORM & MODAL LOGIC
   ========================================= */
const addParticipant = (person) => {
    // Add the new text entry
    const newEntry = document.createElement("p");
    newEntry.textContent = `🎟️ ${person.name} from ${person.hometown} has RSVP'd.`;
    confirmationArea.appendChild(newEntry);

    // Update the counter
    count++;
    rsvpCountDisplay.textContent = `⭐ ${count} people have RSVP'd to this event!`;
};

const toggleModal = (person) => {
    modal.style.display = "flex";
    modalText.textContent = `🙌🏾 Thanks for RSVPing, ${person.name}! We can't wait to see you! 🎉`;
    
    // Optional: Auto-close after 5 seconds
    setTimeout(closeModal, 5000);
};

const closeModal = () => {
    modal.style.display = "none";
};

const validateForm = (event) => {
    event.preventDefault(); // Stop page from refreshing
    let containsErrors = false;
    const inputs = rsvpForm.elements;

    // Create the object
    const person = {
        name: inputs[0].value,
        email: inputs[1].value,
        hometown: inputs[2].value
    };

    // Validation Loop
    for (let i = 0; i < 3; i++) {
        if (inputs[i].value.length < 2) {
            containsErrors = true;
            inputs[i].classList.add("error");
        } else {
            inputs[i].classList.remove("error");
        }
    }

    // Extra Email Validation
    if (!person.email.includes("@") || !person.email.endsWith(".com")) {
        containsErrors = true;
        inputs[1].classList.add("error");
    }

    if (!containsErrors) {
        addParticipant(person);
        toggleModal(person);
        
        // Clear fields
        for (let input of inputs) {
            if (input.type === "text") input.value = "";
        }
    }
};

/* =========================================
   5. EVENT LISTENERS
   (The "Triggers")
   ========================================= */
themeButton.addEventListener("click", toggleDarkMode);
motionButton.addEventListener("click", reduceMotion);
rsvpButton.addEventListener("click", validateForm);
modalButton.addEventListener("click", closeModal);