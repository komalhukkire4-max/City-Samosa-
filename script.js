
// Select all menu filter buttons
const filterButtons = document.querySelectorAll(".filters button");

// Select all food cards
const foodCards = document.querySelectorAll(".food-card");

// Add click event to every filter button
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Highlight selected button
        button.classList.add("active");

        // Get selected category
        const category = button.dataset.filter;

        // Show or hide food cards
        foodCards.forEach(card => {

            if (
                category === "all" ||
                card.dataset.category === category
            ) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

});
