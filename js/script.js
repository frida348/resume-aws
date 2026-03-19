document.addEventListener("mousemove", (e) => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    document.querySelector("#inicio").style.backgroundPosition =
        `${50 + x * 5}% ${50 + y * 5}%`;
});