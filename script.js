let canva = document.getElementById("canva");
let c = canva.getContext('2d');

function init() {
    
    canva.width = window.innerWidth;
    canva.height = window.innerHeight;
 
    draw();
}

function draw() {
    
    c.clearRect(0, 0, canva.width, canva.height);

    // Cuadrados
    c.fillStyle = "red";
    c.fillRect(100, 100, 100, 100);
    c.fillStyle = "green";
    c.fillRect(200, 200, 100, 100);
    c.fillStyle = "blue";
    c.fillRect(300, 100, 100, 100);

    // Líneas
    c.beginPath();
    c.moveTo(100, 100);
    c.lineTo(400, 100);
    c.lineTo(400, 300);
    c.lineTo(100, 300);
    c.closePath(); // Mejor que repetir el primer punto
    c.strokeStyle = "black";
    c.stroke();

    // Círculo fijo
    c.beginPath();
    c.arc(300, 200, 100, 0, Math.PI * 2, false);
    c.stroke();

    // Círculos aleatorios 
    
    for (let i = 0; i < 200; i++) {
        let x = Math.random() * window.innerWidth;
        let y = Math.random() * window.innerHeight;

        c.beginPath();
        c.arc(x, y, 100, 0, Math.PI * 2, false);
        c.stroke();
    }
}
 
window.addEventListener('resize', init);
 
init();