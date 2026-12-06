// Just the Facts Studios: the website's small helpers. The Games menu closes when you click elsewhere or press Escape,
// and a game page's screenshots open full size in a viewer (arrow keys to step through). Everything works without it.
(function () {
    const menu = document.querySelector(".games-menu");
    if (menu) {
        document.addEventListener("click", e => { if (menu.open && !menu.contains(e.target)) menu.open = false; });
        document.addEventListener("keydown", e => { if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary").focus(); } });
    }

    const links = Array.from(document.querySelectorAll(".gallery .shot a"));
    if (!links.length || typeof HTMLDialogElement !== "function") return;
    const box = document.createElement("dialog");
    box.className = "lightbox";
    box.setAttribute("aria-label", "Screenshot");
    box.innerHTML = '<img alt=""><p></p>' +
        '<button class="lb-prev" aria-label="Previous screenshot">&lsaquo;</button>' +
        '<button class="lb-next" aria-label="Next screenshot">&rsaquo;</button>' +
        '<button class="lb-close" aria-label="Close">&times;</button>';
    document.body.appendChild(box);
    const img = box.querySelector("img"), cap = box.querySelector("p");
    let at = 0;
    const show = i => {
        at = (i + links.length) % links.length;
        img.src = links[at].href;
        img.alt = cap.textContent = links[at].dataset.caption || "";
    };
    links.forEach((a, i) => a.addEventListener("click", e => { e.preventDefault(); show(i); box.showModal(); }));
    box.querySelector(".lb-prev").addEventListener("click", () => show(at - 1));
    box.querySelector(".lb-next").addEventListener("click", () => show(at + 1));
    box.querySelector(".lb-close").addEventListener("click", () => box.close());
    box.addEventListener("click", e => { if (e.target === box) box.close(); });
    box.addEventListener("keydown", e => {
        if (e.key === "ArrowLeft") show(at - 1);
        if (e.key === "ArrowRight") show(at + 1);
    });
})();
