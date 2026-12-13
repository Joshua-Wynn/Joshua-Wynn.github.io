/* simple js script for final project to display thank you message when user clicks submit button for feedback form */

/* assign a const to the form element */
const acknowledge = document.querySelector("#comment");
/* attach an event listener to submit button and pass to function */
acknowledge.addEventListener("submit", feedbackAck);
/* assign a const to an empty string that will display the response message*/
const response = document.querySelector("#response");
/* create a function that accepts the event */
function feedbackAck(ev){
    /* prevent the default page refresh */
    ev.preventDefault();
    /* update the response value to display thank you message */
    response.textContent = "Thank you for submitting feedback!";
}
 