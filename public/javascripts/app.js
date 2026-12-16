const filtroColor = document.querySelector("#filtro-color");

filtroColor?.addEventListener("change", () => {
    const color = filtroColor.value;
    document.querySelectorAll(".tarjeta").forEach(tarjeta => {
        const visible = !color || (tarjeta.dataset.color === color);
        if (!visible) {
            tarjeta.classList.add("oculto");
        } else {
            tarjeta.classList.remove("oculto");
        }
    });
});