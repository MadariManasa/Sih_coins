document.querySelectorAll('.circle-box').forEach(box => {
    box.addEventListener('click', () => {
        alert(box.querySelector('h3').innerText);
    });
});
