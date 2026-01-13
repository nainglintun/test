// You can add interactive features here.
document.addEventListener('DOMContentLoaded', function() {
    console.log("Website loaded successfully!");

    // Example: Alert when 'My basket' is clicked
    const basketButton = document.querySelector('.btn-dark');
    if (basketButton) {
        basketButton.addEventListener('click', function() {
            alert('Your basket is currently empty!');
        });
    }
});
