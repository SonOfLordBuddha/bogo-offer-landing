// Wait for the entire HTML document to be loaded and parsed
document.addEventListener('DOMContentLoaded', () => {

    // Select all the necessary elements from the DOM
    const optionBoxes = document.querySelectorAll('.option-box');
    const totalPriceDisplay = document.getElementById('total-price-display');

    // Function to generate the HTML for the size/color selectors
    const createDetailSelectors = (unitCount) => {
        let html = '';
        // As seen in the image, the first two have specific default values
        const defaultValues = [{
                size: 'S',
                color: 'Black'
            },
            {
                size: 'S',
                color: 'Colour'
            }
        ];

        for (let i = 1; i <= unitCount; i++) {
            const sizeDefault = defaultValues[i - 1]?.size || 'Size';
            const colorDefault = defaultValues[i - 1]?.color || 'Colour';

            html += `
                <div class="item-selector">
                    <span>#${i}</span>
                    <div class="dropdowns">
                        <select name="size_${unitCount}_${i}">
                            <option>${sizeDefault}</option>
                            ${sizeDefault !== 'S' ? '<option value="S">S</option>' : ''}
                            <option value="M">M</option>
                            <option value="L">L</option>
                        </select>
                        <select name="color_${unitCount}_${i}">
                            <option>${colorDefault}</option>
                            ${colorDefault !== 'Black' ? '<option value="Black">Black</option>' : ''}
                            <option value="White">White</option>
                            <option value="Blue">Blue</option>
                        </select>
                    </div>
                </div>
            `;
        }
        return html;
    };

    // Function to handle the selection of an option
    const selectOption = (selectedBox) => {
        // 1. Remove 'selected' class from all boxes
        optionBoxes.forEach(box => box.classList.remove('selected'));

        // 2. Add 'selected' class to the clicked box
        selectedBox.classList.add('selected');

        // 3. Check the corresponding radio button
        const radio = selectedBox.querySelector('.hidden-radio');
        if (radio) radio.checked = true;

        // 4. Update the total price display
        const price = selectedBox.dataset.price;
        totalPriceDisplay.textContent = `Total : $${parseFloat(price).toFixed(2)} USD`;

        // 5. Update the details content for all boxes
        updateAllDetails();
    };

    // Function to clear old details and generate new ones based on selection
    const updateAllDetails = () => {
        optionBoxes.forEach(box => {
            const detailsContainer = box.querySelector('.details-content');
            const unitCount = parseInt(box.dataset.units, 10);

            // Generate and inject the selectors HTML
            detailsContainer.innerHTML = createDetailSelectors(unitCount);
        });
    };

    // Add a click event listener to each option box
    optionBoxes.forEach(box => {
        box.addEventListener('click', () => {
            selectOption(box);
        });
    });

    // Initial setup:
    // Find the initially selected box and populate its details on page load.
    const initiallySelected = document.querySelector('.option-box.selected');
    if (initiallySelected) {
        selectOption(initiallySelected);
    }
});