import gsap from "gsap";
import data from "../json/ninjas.json";

class Ninja {
    constructor() {

        console.log("Ninja");

        const littleNinja = document.createElement("img");
        littleNinja.src = "/images/little_substance.png";
        document.body.appendChild(littleNinja);
        littleNinja.id = "ninja";

        let title = document.getElementById("textTitle");
        let text = document.getElementById("text");

        let number = document.getElementById("number");
        let back = document.getElementById("back");
        let forward = document.getElementById("forward");

        // console.log(data.ninjas[0].title);

        let index = 0;
        
        const changeStuff = () => {
            const ninja = data.ninjas[index];
            title.innerHTML = ninja.title;
            text.innerHTML = ninja.text;
            number.innerHTML = index < 9 ? `<mark id="first">0</mark>${index}` : index;
        }

        changeStuff();

        forward.addEventListener("click", ()=> {
            index++;
            if (index>= data.ninjas.length) {
                index = 0;
            }
            changeStuff();
        });

        back.addEventListener("click", ()=> {
            index--;
            if (index < 0) {
                index = data.ninjas.length -1;
            }
            changeStuff();
        });


    }
}

export default Ninja;