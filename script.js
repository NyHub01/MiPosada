function actualizarContador() {
    const fechaEvento = new Date('December 6, 2025 17:30:00');
    const ahora = new Date();
    const diferencia = fechaEvento - ahora;
  
    if (diferencia <= 0) return;
  
    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diferencia / (1000 * 60)) % 60);
    const segundos = Math.floor((diferencia / 1000) % 60);
  
    document.getElementById('dias').textContent = dias;
    document.getElementById('horas').textContent = horas;
    document.getElementById('minutos').textContent = minutos;
    document.getElementById('segundos').textContent = segundos;
  }
  
  setInterval(actualizarContador, 1000);
  actualizarContador();
  
  // BOTONES DE WHATSAPP
  const numero = "8115559626";
  
  document.getElementById("confirmar").href = `https://wa.me/52${numero}?text=${encodeURIComponent("¡Hola! Confirmo asistencia para la posada y fiesta de Alan. De parte de Familia: ")}`;
  
  document.getElementById("no-asistir").href = `https://wa.me/52${numero}?text=${encodeURIComponent("Hola, no podré asistir esta vez, pero muchas gracias por considerarme :(")}`;

  document.getElementById("btn-musica").addEventListener("click", () => {
    const musica = document.getElementById("musica");
    musica.play();
  });
  
  function crearNieve() {
    const snow = document.getElementById("snow");
  
    for (let i = 0; i < 40; i++) { // número de copos
      const copo = document.createElement("div");
      copo.classList.add("snowflake");
  
      // Puedes usar diferentes símbolos aquí
      const simbolos = ["❄", "✦", "✧"];
      copo.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
  
      // Posición horizontal aleatoria
      copo.style.left = Math.random() * 100 + "vw";
  
      // Tamaños variados (8px a 28px)
      copo.style.fontSize = (Math.random() * 20 + 8) + "px";
  
      // Velocidad random (3s a 7s)
      copo.style.animationDuration = (Math.random() * 4 + 3) + "s";
  
      // Opacidad random
      copo.style.opacity = (Math.random() * 0.6 + 0.5);
  
      // Tonos celestes diferentes
      const colores = ["#d4efff", "#a8dbff", "#cde9ff"];
      copo.style.color = colores[Math.floor(Math.random() * colores.length)];
  
      snow.appendChild(copo);
    }
  }
  
  crearNieve();
  