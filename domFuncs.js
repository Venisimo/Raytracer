const SetX = document.getElementById("setX");
const SetY = document.getElementById("setX");
const SetZ = document.getElementById("setX");

const GetX = document.getElementById("getX");
const GetY = document.getElementById("getY");
const GetZ = document.getElementById("getZ");

const Inputs = document.querySelectorAll("input");

document.getElementById("lightLeft").onclick = () => { lightPos.x -= 0.5; render(); };
document.getElementById("lightRight").onclick = () => { lightPos.x += 0.5; render(); };
document.getElementById("lightUp").onclick = () => { lightPos.y += 0.5; render(); };
document.getElementById("lightDown").onclick = () => { lightPos.y -= 0.5; render(); };

document.getElementById("increaseZ").onclick = () => { lightPos.z += 0.5; render(); };
document.getElementById("decreaseZ").onclick = () => { lightPos.z -= 0.5; render(); };

document.getElementById("rerender").onclick = () => {
    Inputs.forEach(element => {
        if (isNumber(element.value)) {
            if (element.id == "setX") lightPos.x = element.value;
            else if (element.id == "setY") lightPos.y = element.value;
            else lightPos.z = element.value;
        }
    });
    render();
}

document.getElementById("getCoord").onclick = () => {
    GetX.innerHTML = lightPos.x;
    GetY.innerHTML = lightPos.y;
    GetZ.innerHTML = lightPos.z;
}

document.getElementById("save").onclick = function() {
    const link = document.createElement('a');
    link.download = "canvas-render.png";               
    link.href = canvas.toDataURL("image/png");  
    link.click();                               
};
