(function () {
    const grid = document.querySelector(".work-grid");
    if (!grid) {
        return;
    }

    const mobileQuery = window.matchMedia("(max-width: 800px)");

    function resetCards(cards) {
        cards.forEach((card) => {
            card.style.position = "";
            card.style.width = "";
            card.style.left = "";
            card.style.top = "";
        });
        grid.style.height = "";
        grid.classList.remove("is-masonry");
    }

    function layout() {
        const cards = Array.from(grid.querySelectorAll(".work-card"));
        resetCards(cards);

        if (mobileQuery.matches || cards.length === 0) {
            return;
        }

        const styles = getComputedStyle(grid);
        const gapX = parseFloat(styles.columnGap || styles.gap) || 28;
        const gapY = parseFloat(styles.rowGap || styles.gap) || 28;
        const colWidth = (grid.clientWidth - gapX) / 2;
        const colHeights = [0, 0];

        grid.classList.add("is-masonry");

        cards.forEach((card) => {
            card.style.width = colWidth + "px";
            const column = colHeights[0] <= colHeights[1] ? 0 : 1;
            const left = column === 0 ? 0 : colWidth + gapX;
            const top = colHeights[column];

            card.style.left = left + "px";
            card.style.top = top + "px";
            colHeights[column] = top + card.offsetHeight + gapY;
        });

        grid.style.height = Math.max(colHeights[0], colHeights[1]) - gapY + "px";
    }

    const images = Array.from(grid.querySelectorAll("img"));
    let pending = images.length;

    function imageSettled() {
        pending -= 1;
        if (pending <= 0) {
            layout();
        }
    }

    images.forEach((image) => {
        if (image.complete) {
            imageSettled();
        } else {
            image.addEventListener("load", imageSettled);
            image.addEventListener("error", imageSettled);
        }
    });

    if (pending <= 0) {
        layout();
    }

    window.addEventListener("resize", layout);
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(layout);
    }
})();
