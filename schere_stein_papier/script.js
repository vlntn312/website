const button_scissors = document.getElementById("button_scissors");
const button_rock = document.getElementById("button_rock");
const button_paper = document.getElementById("button_paper");
const result_frame= document.getElementById("result_frame");


function game(option) {
    result_frame.style.backgroundColor = "#380092";
    if (option == 0) {
        button_rock.disabled = true;
        button_paper.disabled = true;
    } else if (option == 1) {
        button_scissors.disabled = true;
        button_paper.disabled = true;
    } else if (option == 2) {
        button_scissors.disabled = true;
        button_rock.disabled = true;
    }

    status_display_computer.innerHTML = "Computer wählt...";

    let computer = Math.floor(Math.random() * 3);

    if (computer == option) {
        result_frame.backgroundColor = "#380092";
    }
}