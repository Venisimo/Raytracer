const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const Width = canvas.width;
const Height = canvas.height;
const AmbientLight = 0.2;
const Epsilon = 0.001;

function traceRay(ray) {
    let nearest = Infinity;
    let hitSphere = null;

    for (const sphere of spheres) {
        const distance = sphere.intersect(ray);
        if (distance !== null && distance < nearest && distance > Epsilon) {
            nearest = distance;
            hitSphere = sphere;
        }
    }


    if (!hitSphere) return new Color(0, 0, 255);

    const point = ray.origin.add(ray.direction.mul(nearest));
    const normal = point.sub(hitSphere.center).norm();
    const toLight = lightPos.sub(point).norm();

    const diff = Math.max(0.0, normal.dot(toLight));

    const shadowOrigin = point.add(normal.mul(Epsilon));
    const shadowRay = new Ray(shadowOrigin, toLight);

    for (const sphere of spheres) {
        const distance = sphere.intersect(shadowRay);

        if (distance !== null && distance > Epsilon) {
            return hitSphere.color.mul(AmbientLight);
        }
    }
    
    return hitSphere.color;
}


function render() {
  const img = ctx.getImageData(0, 0, Width, Height);
  const data = img.data;

  for (let y = 0; y < Height; y++) {
    for (let x = 0; x < Width; x++) {

      const px = (x / Width - 0.5) * 2;
      const py = (0.5 - y / Height) * 2;

      const ray = new Ray(camera, new Vector(px, py, 1));

      const color = traceRay(ray);

      const i = (y * Width + x) * 4;

      data[i] = color.R;
      data[i + 1] = color.G;
      data[i + 2] = color.B;
      data[i + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
}

function isNumber(value) {
    return value !== "" && !isNaN(value) && Number.isFinite(Number(value));
}