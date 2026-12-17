const button_scissors = document.getElementById("button_scissors");
const button_rock = document.getElementById("button_rock");
const button_paper = document.getElementById("button_paper");
const result_frame = document.getElementById("result_frame");
const restart_button = document.getElementById("restart_button");



function restart() {
    button_scissors.disabled = false;
    button_rock.disabled = false;
    button_paper.disabled = false;
    restart_button.disabled = true;
    restart_button.style.cursor = "default";

    button_scissors.style.backgroundColor = "";
    button_rock.style.backgroundColor = "";
    button_paper.style.backgroundColor = "";

    result_frame.style.background = "transparent";
    result_display.innerHTML = "";

    result_computer.innerHTML = "";
    status_display_computer.innerHTML = "Computer wartet..."
}


function game(option) {
    result_frame.style.backgroundColor = "#380092";
    if (option == 0) {
        button_scissors.style.backgroundColor = "#5a5a5a";
        button_scissors.disabled = true;
        button_rock.disabled = true;
        button_paper.disabled = true;
    } else if (option == 1) {
        button_rock.style.backgroundColor = "#5a5a5a";
        button_rock.disabled = true;
        button_scissors.disabled = true;
        button_paper.disabled = true;
    } else if (option == 2) {
        button_paper.style.backgroundColor = "#5a5a5a";
        button_paper.disabled = true;
        button_scissors.disabled = true;
        button_rock.disabled = true;
    }

    status_display_computer.innerHTML = "Computer wählt...";

    let computer = Math.floor(Math.random() * 3);

    if (computer == 0) result_computer.innerHTML = "Schere";
    else if (computer == 1) result_computer.innerHTML = "Stein";
    else if (computer == 2) result_computer.innerHTML = "Papier";

    let result = option - computer;

    if (result == 0) {
        result_frame.style.backgroundColor = "#380092";
        result_display.innerHTML = "Unentschieden!";
    } else if (result == 1 || result == -2) {
        result_frame.style.backgroundColor = "#006416";
        result_display.innerHTML = "Gewonnen!";
    } else {
        result_frame.style.backgroundColor = "#790000";
        result_display.innerHTML = "Verloren!";
    }
    restart_button.disabled = false;
    restart_button.style.cursor = "pointer";
}