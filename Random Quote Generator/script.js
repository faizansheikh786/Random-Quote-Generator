let qouteElement = document.getElementById("quote");
let authorElement = document.getElementById("author");

let newQuotebtn = document.getElementById("new-quote-btn");
let copybtn = document.getElementById("copy-btn");
let favouratebtn = document.getElementById("favorite-btn");

const quotes = [
    {
        text: "Don't Compare Yourself With Others Because No One Can Play Your Role Better Than You",
        author: "APJ Abdul Kalam"
    },
    {
        text: "Hardships Often Prepare Ordinary People For An Extraordinary Destiny",
        author: "C.S Lewis"
    },
    {
        text: "The Satisfaction Of Winning When People Wait For You To Lose",
        author: "Pankaj Sijaria"
    },
    {
        text: "Matering Others Is Strength , Mastering Yourself Is True Power",
        author: "Lao Tzu"
    },
    {
        text: "The Scariest Moment Is Always Just Before You Start",
        author: "Stephen King"
    },
    {
        text: "Hard Times Always Lead To Something Great",
        author: "Betsey Johnson"
    }
];

newQuotebtn.addEventListener('click', function () {
    const randomIndex = Math.floor(Math.random() * quotes.length);

    const selectedQuote = quotes[randomIndex];

    qouteElement.textContent = selectedQuote.text;
    authorElement.textContent = selectedQuote.author;
})


