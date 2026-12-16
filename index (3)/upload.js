let deleteButtons = document.querySelectorAll(".delete-btn");

deleteButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        let item = button.closest(".uploaded-item");
        item.remove();
    });
});