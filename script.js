function atualizarRelogio() {
    document.getElementById("relogio").textContent =
        new Date().toLocaleTimeString("pt-BR", {
            timeZone: "America/Sao_Paulo",
            hour: "2-digit",
            minute: "2-digit"
        });
}
atualizarRelogio();
setInterval(atualizarRelogio, 1000);