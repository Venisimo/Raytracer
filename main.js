alert("Трассировщик работающий в браузере!");
alert("Введите координаты положение камеры");
inputCamera();


alert("Введите координаты источника света");
inputLight();


const camera = new Vector(Number(cameraX), Number(cameraY), Number(cameraZ));
const lightPos = new Vector(Number(lightX), Number(lightY), Number(lightZ));

const spheres = [
  new Sphere(new Vector(0, 0, 0), 2, new Color(255, 0, 0)),
  new Sphere(new Vector(0, 3, 0), 1, new Color(255, 255, 0))
];

render();