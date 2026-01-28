
function validateLogin() {
    var id = document.getElementById("idNumber").value.trim();
    var captcha = document.getElementById("captcha").value.trim();

    if (id === "" || id.length !== 13 || isNaN(id)) {
        alert("Please enter a valid 13-digit South African ID number.");
        return false;
    }

    if (captcha !== "8") {
        alert("Incorrect answer to the CAPTCHA. Please try again.");
        document.getElementById("captcha").value = "";
        document.getElementById("captcha").focus();
        return false;
    }

    return true; 
}

function validateVote() {
    var options = document.getElementsByName("party");
    var selected = false;

    for (var i = 0; i < options.length; i++) {
        if (options[i].checked) {
            selected = true;
            break;
        }
    }

    if (!selected) {
        alert("Please select a political party before submitting your vote.");
        return false;
    }

    var confirmVote = confirm("Are you sure you want to cast your vote for this party? This action cannot be undone.");
    return confirmVote;
}
