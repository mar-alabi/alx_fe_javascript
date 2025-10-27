window.addEventListener("DOMContentLoaded", function () {
  const quoteDisplay = document.getElementById("quoteDisplay");
  const newQuoteButton = document.getElementById("newQuote");
  const newQuotext = document.getElementById("newQuoteText");
  const newQuoteCategory = document.getElementById("newQuoteCategory");
  const addQuoteButton = document.getElementById("addQuote");
  const categoryPicker = document.getElementById("category-picker");

  let quotesArray = [
    {
      quoteText: "Patience is beautiful",
      category: "faith",
    },
    {
      quoteText: "With hardship comes ease",
      category: "faith",
    },
    {
      quoteText: "Work hard, stay humble",
      category: "motivation",
    },
    {
      quoteText: "Never give up",
      category: "motivation",
    },
  ];
  let categoriesArray = ["faith", "motivation", "love"];
  function showRandomQuote(category) {
    const filteredArray = quotesArray.filter(
      (quote) => quote.category === category
    );

    let quoteIndex = Math.floor(Math.random() * filteredArray.length);
    if (filteredArray.length === 0) {
      quoteDisplay.textContent = "No quotes found for this category.";
      return;
    } else {
      quoteDisplay.innerHTML = `
  <p>${filteredArray[quoteIndex].quoteText}</p>
  `;
    }
  }
  newQuoteButton.addEventListener("click", function () {
    let choice = document.querySelector("input[name='category']:checked");
    if (choice) {
      showRandomQuote(choice.value);
    } else {
      console.log("Please select a category first!");
    }
  });

  function createAddQuoteForm() {
    if (newQuoteCategory.value && newQuotext.value) {
      let newQuote = {
        quoteText: `${newQuotext.value}`,
        category: `${newQuoteCategory.value}`,
      };
      quotesArray.push(newQuote);
    }
    if (!categoriesArray.includes(newQuoteCategory.value)) {
      categoriesArray.push(`${newQuoteCategory.value}`);

      // create radio input
      const newRadio = document.createElement("input");
      newRadio.type = "radio";
      newRadio.id = `${newQuoteCategory.value}`;
      newRadio.name = "category";
      newRadio.value = `${newQuoteCategory.value}`;

      // create label
      const newLabel = document.createElement("label");
      newLabel.setAttribute("for", `${newQuoteCategory.value}`);
      newLabel.textContent = `${newQuoteCategory.value}`;

      // create line break
      const lineBreak = document.createElement("br");

      // append all to category picker
      categoryPicker.appendChild(newRadio);
      categoryPicker.appendChild(newLabel);
      categoryPicker.appendChild(lineBreak);
    }
  }

  addQuoteButton.addEventListener("click", createAddQuoteForm);
});
