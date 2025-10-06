const canvas = document.getElementById("gameCanvas");
let ctx = canvas.getContext("2d");

// Dimensiones del canvas
const window_height = window.innerHeight;
const window_width = window.innerWidth;
canvas.height = window_height;
canvas.width = window_width;
canvas.style.background = "#ff8";

// Clase Circle
class Circle {
  constructor(x, y, radius, color, text, speed) {
    this.posX = x;
    this.posY = y;
    this.radius = radius;
    this.originalColor = color;
    this.color = color;
    this.text = text;
    this.speed = speed;
    this.dx = (Math.random() < 0.5 ? -1 : 1) * this.speed;
    this.dy = (Math.random() < 0.5 ? -1 : 1) * this.speed;
    this.flashTime = 0;
  }

  draw(context) {
    context.beginPath();
    context.strokeStyle = this.color;
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = "20px Arial";
    context.fillText(this.text, this.posX, this.posY);
    context.lineWidth = 2;
    context.arc(this.posX, this.posY, this.radius, 0, Math.PI * 2, false);
    context.stroke();
    context.closePath();
  }

  move() {
    this.posX += this.dx;
    this.posY += this.dy;

    // Rebote en los bordes
    if (this.posX + this.radius > window_width || this.posX - this.radius < 0) {
      this.dx = -this.dx;
      this.posX = Math.max(this.radius, Math.min(this.posX, window_width - this.radius));
    }

    if (this.posY + this.radius > window_height || this.posY - this.radius < 0) {
      this.dy = -this.dy;
      this.posY = Math.max(this.radius, Math.min(this.posY, window_height - this.radius));
    }

    // Control del "flash" azul
    if (this.flashTime > 0) {
      this.flashTime--;
      if (this.flashTime === 0) {
        this.color = this.originalColor;
      }
    }
  }

  detectCollision(otherCircle) {
    const dx = this.posX - otherCircle.posX;
    const dy = this.posY - otherCircle.posY;
    const distance = Math.sqrt(dx * dx + dy * dy);
    return distance < this.radius + otherCircle.radius;
  }

  handleCollision(otherCircle) {
    // Vector entre los círculos
    const dx = this.posX - otherCircle.posX;
    const dy = this.posY - otherCircle.posY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    // Normalizar el vector
    const nx = dx / distance;
    const ny = dy / distance;

    // Separar los círculos para que no se queden pegados
    const overlap = (this.radius + otherCircle.radius) - distance;
    const correction = overlap / 2;

    this.posX += nx * correction;
    this.posY += ny * correction;
    otherCircle.posX -= nx * correction;
    otherCircle.posY -= ny * correction;

    // Intercambiar direcciones (rebote simple)
    const tempDx = this.dx;
    const tempDy = this.dy;
    this.dx = otherCircle.dx;
    this.dy = otherCircle.dy;
    otherCircle.dx = tempDx;
    otherCircle.dy = tempDy;

    // "Flash" azul
    this.color = "#0000FF";
    otherCircle.color = "#0000FF";
    this.flashTime = 10;
    otherCircle.flashTime = 10;
  }

  update(context) {
    this.move();
    this.draw(context);
  }
}

// Crear círculos
let circles = [];

function generateCircles(n) {
  for (let i = 0; i < n; i++) {
    let radius = Math.random() * 30 + 20;
    let x = Math.random() * (window_width - radius * 2) + radius;
    let y = Math.random() * (window_height - radius * 2) + radius;
    let color = `#${Math.floor(Math.random() * 16777215).toString(16)}`;
    let speed = Math.floor(Math.random() * 5) + 1;
    let text = `C${i + 1}`;
    circles.push(new Circle(x, y, radius, color, text, speed));
  }
}

// Manejo de colisiones
function handleCollisions() {
  for (let i = 0; i < circles.length; i++) {
    for (let j = i + 1; j < circles.length; j++) {
      let circleA = circles[i];
      let circleB = circles[j];

      if (circleA.detectCollision(circleB)) {
        circleA.handleCollision(circleB);
      }
    }
  }
}

// Animación
function animate() {
  ctx.clearRect(0, 0, window_width, window_height);
  handleCollisions();
  circles.forEach((circle) => circle.update(ctx));
  requestAnimationFrame(animate);
}

// Iniciar
generateCircles(20);
animate();
