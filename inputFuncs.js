
let lightX, lightY, lightZ;
let cameraX, cameraY, cameraZ;

function inputCamera() {
  cameraX = prompt("Введите x");
  cameraY = prompt("Введите y");
  cameraZ = prompt("Введите z");
  CheckXYZ(inputCamera, cameraX, cameraY, cameraZ);
}

function inputLight() {
  lightX = prompt("Введите x");
  lightY = prompt("Введите y");
  lightZ = prompt("Введите z");
  CheckXYZ(inputLight, lightX, lightY, lightZ);
}

function CheckXYZ(func, x, y, z) {
    if (!isNumber(x) || !isNumber(y) || !isNumber(z)) {
        alert("Вы ввели не число!");
        func();
    }
}