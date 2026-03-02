let sceneNumber = 1;

let image = document.getElementById("forest");
let caption = document.getElementById("caption");
let button = document.getElementById("nextButton");
let endMessage = document.getElementById("endMessage");

function advanceScene() {

    if (sceneNumber == 1) {
        image.src = "./images/forest2.jpg";
        caption.innerText =
        "You move in. It starts to get dark, but you continue walking.";
        sceneNumber++;
    }

    else if (sceneNumber == 2) {
        image.src = "./images/forest3.jpg";
        caption.innerText =
        "You're way too deep in the forest. The fog starts to take over your vision.";
        sceneNumber++;
    }

    else if (sceneNumber == 3) {
        endMessage.classList.remove("hidden");
        button.disabled = true;
    }
}

button.addEventListener("click", advanceScene);
