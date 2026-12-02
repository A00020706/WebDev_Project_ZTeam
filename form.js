function validateForm() {

    let valid = true;

    let fname = document.forms["contact-form"]["fname"].value;
    let lname = document.forms["contact-form"]["fname"].value;


    let fNameError = document.getElementById("fname-error");
    fNameError.innerText = "";
    let lNameError = document.getElementById("lname-error");
    lNameError.innerText = "";
    
    //alert(fname);
    if(fname.trim() === "") {
        fNameError.innerText = "Please enter your first name!";
        valid = false;
    }

    if(lname.trim() === "") {
        lNameError.innerText = "Please enter your last name!";
        valid = false;
    }


    var email = document.getElementById("email").value;
    //let emailError = document.getElementById("em-error").value;
    if(email.trim() === "") {
        emailError.innerText = "Please enter your email!";
        valid = false;
    }

   /* let email = document.forms["contact-form"]["email"].value;
    let emailError = document.getElementById("email-error").value;
    emailError.innerText = "";

    if(email.trim() === "") {
        valid = false;
        emailError.innerText = "Please enter your email!";

    }
*/
    //Number Validation
    let numberText = document.forms["contact-form"]["number"].value; 
    let numError = document.getElementById("number-error");
    numError.innerText = "";
    if(isNaN(numberText) || numberText.length != 10  || numberText < 0) {
        numError.innerText = "Number is not valid!"
        valid = false;
    }

    const sel = document.getElementById("contact-method");
    const text = sel.options[sel.selectedIndex].text;
    let error = document.getElementById("contact-method-error");
    error.innerText = "";
    if(text == "None") {
        error.innerText = "Please select contact method!";
        valid = false;
    }

    let message = document.forms["contact-form"]["message"].value;
    let messageError = document.getElementById("message-error");
    messageError.innerText = "";
    if(message.trim() === "") {
        messageError.innerText = "Please enter a message!";
        valid = false;
    }


    if(!valid) {
        event.preventDefault();
    }
}
