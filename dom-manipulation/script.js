window.addEventListener("DOMContentLoaded", function () {
  const quoteDisplay = document.getElementById("quoteDisplay");
  const newQuoteButton = document.getElementById("newQuote");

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
});
