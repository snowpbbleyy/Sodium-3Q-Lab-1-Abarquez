const PI = 3.1215;
const G = 6.6743e-11;

function enterTime () {
    let r = parseFloat(document.getElementById("Radius").value);
    let M = parseFloat(document.getElementById("Mass").value);
    let T = Math.sqrt((4 *PI*PI * (r**3)) / (G * M));

    let output = `The time of the Kepler’s Third Law of Planetary Motion is ${T}`;
    document.getElementById("result").innerText = output;
}   