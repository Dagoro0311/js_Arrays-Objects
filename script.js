// Task 1: Create and Use an Object
let book = {
    title: "Harry Potter and the Sorcerer's Stone",
    author: "J.K. Rowling",
    pages: 309,
    isRead: true
};

// Dot notation
console.log(book.title);
console.log(book.author);

// Bracket notation
console.log(book["pages"]);
console.log(book["isRead"]);

// Update and add properties
book.isRead = true;
book.genre = "Fantasy";

console.log(book);


// Task 2: Create and Modify an Array of Objects
let movies = [
    {
        title: "Harry Potter and the Sorcerer's Stone",
        director: "Chris Columbus",
        year: 2001
    },
    {
        title: "Harry Potter and the Chamber of Secrets",
        director: "Chris Columbus",
        year: 2002
    },
    {
        title: "Harry Potter and the Prisoner of Azkaban",
        director: "Alfonso Cuarón",
        year: 2004
    }
];

// Print title of the second movie
console.log(movies[1].title);

// Add a new movie
movies.push({
    title: "Harry Potter and the Goblet of Fire",
    director: "Mike Newell",
    year: 2005
});

// Update year of the first movie
movies[0].year = 2001;

// Print updated array
console.log(movies);


// Task 3: Combine Objects and Arrays
let student = {
    name: "Dona Claire L. Dagoro",
    age: 23,
    subjects: ["Logical Programming","Advance Database","Capstone"]
};

// Print first subject
console.log(student.subjects[0]);

// Add new subject
student.subjects.push("Practicum/OJT");

// Print updated student object
console.log(student);


// Task 4: Challenge Task (Optional)
let recipe = {
    name: "Butterbeer",
    ingredients: [
        { name: "Cream Soda", quantity: "2 cups" },
        { name: "Butterscotch Syrup", quantity: "2 tbsp" },
        { name: "Vanilla Ice Cream", quantity: "1 scoop" }
    ],
    isVegetarian: true
};

// Add new ingredient
recipe.ingredients.push({
    name: "Whipped Cream",
    quantity: "1/2 cup"
});

// Print second ingredient name
console.log(recipe.ingredients[1].name);

// Print entire recipe object
console.log(recipe);
