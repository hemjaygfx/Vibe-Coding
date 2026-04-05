/* ============================================
   TYPING ANIMATION SETUP
   ============================================ */

/* The text to be displayed with typing effect */
const text = "Frontend Developer | Building clean, responsive, and user-friendly web experiences";

/* Reference to the HTML element where typing text appears */
const typingElement = document.getElementById("typing-text");

/* Counter to track current position in text */
let index = 0;

/* ============================================
   TYPING ANIMATION FUNCTION
   ============================================ */
/**
 * Simulates a typing animation by adding characters one at a time
 * Recursively calls itself with a 50ms delay between characters
 */
function typeText() {
  /* Check if we've finished typing the entire text */
  if (index < text.length) {
    /* Add the current character to the element */
    typingElement.textContent += text.charAt(index);
    
    /* Move to next character */
    index++;
    
    /* Wait 50ms before typing the next character */
    setTimeout(typeText, 50);
  }
}

/* ============================================
   BUTTON CLICK HANDLER
   ============================================ */
/**
 * Handles "View My Projects" button click
 * Currently shows alert - can be updated to navigate to projects section
 */
function scrollToProjects() {
  alert("Projects section coming soon!");
  /* TODO: Replace with actual navigation logic */
}

/* ============================================
   PAGE LOAD EVENT
   ============================================ */
/* Start typing animation when page finishes loading */
window.addEventListener("load", typeText);

