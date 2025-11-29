class Vector {
  constructor(x, y, z) {
    this.x = x; this.y = y; this.z = z;
  }

  add(v) { return new Vector(this.x + v.x, this.y + v.y, this.z + v.z); }
  sub(v) { return new Vector(this.x - v.x, this.y - v.y, this.z - v.z); }
  mul(s) { return new Vector(this.x * s, this.y * s, this.z * s); }

  dot(v) { return this.x * v.x + this.y * v.y + this.z * v.z; }

  length() { return Math.sqrt(this.dot(this)); }
  norm() { return this.mul(1 / this.length()); }
}

class Ray {
  constructor(origin, direction) {
    this.origin = origin;
    this.direction = direction.norm();
  }
}

class Sphere {
  constructor(center, radius, color) {
    this.center = center;
    this.radius = radius;
    this.color = color;
  }

  intersect(ray) {
    const OC = ray.origin.sub(this.center);
    
    const b = OC.dot(ray.direction);
    
    const c = OC.dot(OC) - Math.pow(this.radius, 2);
    
    const h = Math.pow(b, 2) - c;

    if (h < 0) return null;

    return -b - Math.sqrt(h);
  }
}

class Color {
  constructor(R, G, B) {
    this.R = R;
    this.G = G;
    this.B = B;
  }
  mul(s) { return new Color(this.R * s, this.G * s, this.B * s); }
}