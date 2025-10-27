window.addEventListener("DOMContentLoaded", function () {
  // ===== Select all needed elements =====
  const quoteDisplay = document.getElementById("quoteDisplay");
  const newQuoteButton = document.getElementById("newQuote");
  const newQuotext = document.getElementById("newQuoteText");
  const newQuoteCategory = document.getElementById("newQuoteCategory");
  const addQuoteButton = document.getElementById("addQuote");
  const categoryPicker = document.getElementById("category-picker");
  const message = document.getElementById("message");
  document
    .getElementById("importFile")
    .addEventListener("change", importFromJsonFile);

  // ===== Starting data =====
  let quotesArray = [
    { quoteText: "Patience is beautiful", category: "faith" },
    { quoteText: "With hardship comes ease", category: "faith" },
    { quoteText: "Work hard, stay humble", category: "motivation" },
    { quoteText: "Never give up", category: "motivation" },
  ];

  let categoriesArray = ["faith", "motivation", "love"];

  loadQuotes();
  loadCategories();
  renderCategoryButtons();

  // ===== Function to show a random quote =====
  function showRandomQuote(category) {
    // load the quotes here
    const filteredArray = quotesArray.filter(
      (quote) => quote.category === category
    );

    if (filteredArray.length === 0) {
      quoteDisplay.textContent = "No quotes found for this category.";
      return;
    }

    let randomIndex = Math.floor(Math.random() * filteredArray.length);
    quoteDisplay.innerHTML = `<p>${filteredArray[randomIndex].quoteText}</p>`;
  }

  // ===== When the user clicks “Show New Quote” =====
  newQuoteButton.addEventListener("click", function () {
    const selectedCategory = document.querySelector(
      "input[name='category']:checked"
    );

    if (selectedCategory) {
      showRandomQuote(selectedCategory.value);
    } else {
      quoteDisplay.textContent = "Please select a category first!";
    }
  });

  // ===== Function to add a new quote (and possibly a new category) =====
  function createAddQuoteForm() {
    const textValue = newQuotext.value.trim();
    const categoryValue = newQuoteCategory.value.trim().toLowerCase();

    if (!textValue || !categoryValue) {
      quoteDisplay.textContent = "Please fill in both fields.";
      return;
    }

    // 1️⃣ Add the new quote to the array
    const newQuote = { quoteText: textValue, category: categoryValue };
    quotesArray.push(newQuote);
    // store the new quote here
    saveQuotes();
    // 2️⃣ If this category doesn’t exist yet, create a new radio button dynamically
    if (!categoriesArray.includes(categoryValue)) {
      categoriesArray.push(categoryValue);

      // Create <input type="radio">
      const newRadio = document.createElement("input");
      newRadio.type = "radio";
      newRadio.id = categoryValue;
      newRadio.name = "category";
      newRadio.value = categoryValue;

      // Create <label>
      const newLabel = document.createElement("label");
      newLabel.setAttribute("for", categoryValue);
      newLabel.textContent = categoryValue;

      // Create line break
      const lineBreak = document.createElement("br");

      // Add them all into the DOM
      categoryPicker.appendChild(newRadio);
      categoryPicker.appendChild(newLabel);
      categoryPicker.appendChild(lineBreak);

      saveCategories();
      renderCategoryButtons();

      message.textContent = "New category and quote added!";
    } else {
      message.textContent = "New quote added to existing category!";
    }

    // 3️⃣ Clear input fields
    newQuotext.value = "";
    newQuoteCategory.value = "";
  }

  // ===== Attach event listener =====
  addQuoteButton.addEventListener("click", createAddQuoteForm);

  function saveQuotes() {
    localStorage.setItem("quotes", JSON.stringify(quotesArray));
  }
  function loadQuotes() {
    const storedQuotes = JSON.parse(localStorage.getItem("quotes"));
    if (storedQuotes && Array.isArray(storedQuotes)) {
      quotesArray = storedQuotes;
    }
  }

  function saveCategories() {
    localStorage.setItem("categories", JSON.stringify(categoriesArray));
  }
  function loadCategories() {
    const storedCategories = JSON.parse(localStorage.getItem("categories"));
    if (storedCategories && Array.isArray(storedCategories)) {
      categoriesArray = storedCategories;
    }
  }
  function renderCategoryButtons() {
    categoryPicker.innerHTML = "";
    categoriesArray.forEach((category) => {
      // create input, label, etc., just like in createAddQuoteForm
      // Create <input type="radio">
      const newRadio = document.createElement("input");
      newRadio.type = "radio";
      newRadio.id = category;
      newRadio.name = "category";
      newRadio.value = category;

      // Create <label>
      const newLabel = document.createElement("label");
      newLabel.setAttribute("for", category);
      newLabel.textContent = category;

      // Create line break
      const lineBreak = document.createElement("br");

      // Add them all into the DOM
      categoryPicker.appendChild(newRadio);
      categoryPicker.appendChild(newLabel);
      categoryPicker.appendChild(lineBreak);
    });
  }
  function importFromJsonFile(event) {
    const fileReader = new FileReader();
    fileReader.onload = function (event) {
      const importedQuotes = JSON.parse(event.target.result);
      quotesArray.push(...importedQuotes);
      saveQuotes();
      renderCategoryButtons();
      alert("Quotes imported successfully!");
    };
    fileReader.readAsText(event.target.files[0]);
  }
  document
    .getElementById("exportQuotes")
    .addEventListener("click", function () {
      const jsonData = JSON.stringify(quotesArray, null, 2);
      const blob = new Blob([jsonData], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "quotes.json";
      a.click();
      URL.revokeObjectURL(url);
    });
});
