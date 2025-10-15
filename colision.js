const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Ajustar dimensiones
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
canvas.style.background = "#bde0fe"; // cielo azul claro

let clouds = [];
let score = 0;

// Clase Nube
class Cloud {
  constructor(x, size, color, speed) {
    this.x = x;
    this.y = -size;
    this.size = size;
    this.color = color;
    this.speed = speed;
  }

  draw(context) {
    context.beginPath();
    context.fillStyle = this.color;

    // Dibujo aproximado de una nube con curvas
    const s = this.size;
    const x = this.x;
    const y = this.y;

    context.moveTo(x, y + s * 0.4);
    context.bezierCurveTo(x - s * 0.2, y, x + s * 0.2, y - s * 0.3, x + s * 0.4, y + s * 0.1);
    context.bezierCurveTo(x + s * 0.8, y - s * 0.3, x + s * 1.2, y, x + s, y + s * 0.4);
    context.bezierCurveTo(x + s * 1.2, y + s * 0.6, x + s * 0.8, y + s * 0.8, x + s * 0.4, y + s * 0.6);
    context.bezierCurveTo(x + s * 0.2, y + s * 0.8, x - s * 0.2, y + s * 0.6, x, y + s * 0.4);

    context.closePath();
    context.fill();
  }

  update() {
    this.y += this.speed;

    // Reiniciar nube al llegar abajo
    if (this.y > canvas.height) {
      this.y = -this.size;
      this.x = Math.random() * (canvas.width - this.size);
      this.speed = Math.random() * 2 + 1;
      this.color = randomCloudColor();
    }
  }

  isClicked(mouseX, mouseY) {
    // Caja delimitadora simple para clic
    return (
      mouseX >= this.x - this.size * 0.2 &&
      mouseX <= this.x + this.size * 1.2 &&
      mouseY >= this.y - this.size * 0.3 &&
      mouseY <= this.y + this.size * 0.8
    );
  }
}

// Genera color tipo nube (blanco a gris claro)
function randomCloudColor() {
  const lightness = Math.floor(Math.random() * 20) + 80; // 80–100% luminosidad
  return `hsl(0, 0%, ${lightness}%)`;
}

// Generar varias nubes
function generateClouds(n) {
  for (let i = 0; i < n; i++) {
    const size = Math.random() * 60 + 60;
    const x = Math.random() * (canvas.width - size);
    const color = randomCloudColor();
    const speed = Math.random() * 2 + 1.5;
    clouds.push(new Cloud(x, size, color, speed));
  }
}

// Detectar clic para eliminar nubes
canvas.addEventListener("click", (e) => {
  const rect = canvas.getBoundingClientRect();
  const mouseX = e.clientX - rect.left;
  const mouseY = e.clientY - rect.top;

  for (let i = 0; i < clouds.length; i++) {
    if (clouds[i].isClicked(mouseX, mouseY)) {
      clouds.splice(i, 1);
      score++;

      // Crear una nueva nube
      const size = Math.random() * 60 + 60;
      const x = Math.random() * (canvas.width - size);
      const color = randomCloudColor();
      const speed = Math.random() * 2 + 1.5;
      clouds.push(new Cloud(x, size, color, speed));

      break;
    }
  }
});

// Dibujar contador
function drawScore() {
  ctx.font = "24px Arial";
  ctx.fillStyle = "black";
  ctx.textAlign = "right";
  ctx.fillText(`Nubes eliminadas: ${score}`, canvas.width - 20, 30);
}

// Animación principal
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let cloud of clouds) {
    cloud.update();
    cloud.draw(ctx);
  }

  drawScore();
  requestAnimationFrame(animate);
}

// Iniciar
generateClouds(12);
animate();
