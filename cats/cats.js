let ind = 0;
let score = 0;
let d = {
"movies" : ["The Incredibles", "The Croods", "Cloudy With A Chance of Meatballs", "Despicable Me", "Madagascar", "The Princess Bride", "The Avengers", "The Dark Knight", "The Odyssey","Twilight", "Barbie Movie", "Oppenheimer", "Hacksaw Ridge", "The Green Mile", "The Green Book", "Remember the Titans", "Hidden Figures", "The Social Network", "Back to the Future", "La La Land"],
"sports" : ["Soccer", "Football", "Baseball", "Basketball", "Track", "Swim", "Volleyball", "Hockey", "Javelin", "Powerlifting", "Rockclimbing", "Skateboarding", "Hot Dog Eating", "Breakdancing","Tug-a-war", "Frisbee", "Golf", "Quidditch", "High Jump", "Wrestling"],
"professions" : ["Driver", "Teacher", "Doctor", "Salesman", "Coder", "Mechanics", "Plumber", "Builder", "Writer", "Maid/Butler", "Actor/Actress", "Farmer", "Baker", "Tiktoker","Gameshow Host", "Artist", "Civil Engineer", "Bodyguard", "Mortician", "Mom"],
"locations" : ["New Jersey", "Eiffel Tower", "Canada", "Great Wall of China", "Autobahn", "Petra", "Christ Redeemer", "Chiza Itza", "Great Barrier Reef", "The Amazon Rain Forest", "Aurora Borealis","The Pyramids of Giza", "The Colloseum", "Las Vegas", "Broadway", "CN Tower", "Twin Towers", "Big Ben", "Sydney Opera House", "Mount Everest"],
"plays" : ["Wicked", "Fiddler on the Roof", "Grease", "The Lion King", "Cats", "Romeo and Juliet", "Guys and Dolls", "Into the Woods", "West Side Story", " Mary Poppins", "The Wizard of Oz", "Willy Wonka and the Chocolate Factor","Chicago", "Camelot", "Hairspray", "Cinderella", "Peter Pan", "Phantom of the Opera", "Aladdin", "Beauty and the Beast"],
"heroes" : ["Superman", "Batman", "Ironman", "Captain America", "Spiderman", "Hulk", "Thor", "Wonder woman", "Black Widow", "Hawkeye", "Flash", "Martian Manhunter", "Cyborg", "Robin", "Beastboy", "Raven", "Starfire", "Speedy", "Shang Chi", "Antman"],
"tv" : ["ICarly", "Gravity Falls", "Phineas and Ferb", "The Office", "Big Bang Theory", "Young Sheldon", "Digimon", "Yugioh", "Pokemon", "Young Justice", "Wizards of Waverly Place","Spongebob", "Wix Club", "Paw Patrol", "Arcane", "Ben 10", "Adventure Time", "Game of Thrones", "Big Brother", "Survivor"],
"videogames" : ["Pokemon", "League of Legends", "Minecraft", "Fire Emblem", "Webkinz", "Civilization", "Teamfight Tactics", "CSGO", "Candy Crush", "Mario", "Sonic", "Super Smash Bros", "Mario Kart", "Fortune Street", "Legend of Zelda", "Guitar Hero", "Wii Sports", "Magic the Gathering", "Baldurs Gate 3", "Roulette Wheel (Or Gacha Games [Any])"],
"boardgames" : ["Monopoly", "Chess", "Secret Hitler", "Settlers of Catan", "Checkers", "Connect 4", "Risk", "Uno", "Scrabble", "Battleship", "Mahjong","Clue", " Snakes and Ladders", "Blackjack", "Trouble", "Life", "Candyland", "Sheriff of Nottingham", "Exploding Kittens","Mafia"],
"books" : ["Of Mice and Men", "To Kill a Mockingbird", "Lord of the Flies", "1984", "Fahrenheit 451", "Cat in the Hat", "Self help book (any)", "Coloring Book (any)", "The Bible", "Harry Potter", "Percy Jackson", "Dictionary", "The Great Gatsby", "Moby Dick", "Dracula", "The Lord of the Rings", "Things Fall Apart", "Catch-22", "The Fault in our Stars", "The Boy in Striped Pajamas"],
"people" : ["Elizabeth", "Mark", "Bri"," Kenneth", "Kim", "Bernadette", "Diemmi", "Alexis", "Olivia", "Bella", "Mary", "Melanie", "Michael", "Dennis", "Rhenzo", "Tyler", "Brian", "Kyle", "Kenny", "Barack Obama", "Donald Trump", "Joe Biden", "AOC", "Bernie Sanders", "Zohran Mandami"],
"holidays" : ["Halloween", "Christmas", "Thanksgiving", "Veterans Day", "New Years", "Lunar New Years", "Earth Day", "Pi Day", "International Women's Day", "International Men's Day", "President's Day", "Juneteenth", "Easter", "Last Day of School", "Election Day", "Day of the Daed", "Aprill 11th", "Valentine's Day", "Mother's Day", "Father's Day"]
}

function randomize(l) {
    let h = l.length;
    for (let i = 0; i < h**4; i++) {
        for (let j = 0; j < h; j++) {
            let k = Math.floor(Math.random()*h);
            [l[j], l[k]]=[l[k],l[j]];
        }
    }
    return l;
}
document.getElementById("submit").addEventListener('click', ()=> {
    let cat = document.querySelector('input[name="category"]:checked');
    disappear();
    if (cat) {
        chosen(d[cat.value]);
    }
});
function disappear() {
    const sbm = document.getElementById("submit");
    sbm.style.display='none';
    const cats = document.getElementById("categories");
    cats.style.display='none';
    const one = document.getElementById("next");
    const two = document.getElementById("correct");
    one.style.display='block';
    two.style.display='block';
    const thr = document.getElementById("score");
    thr.style.display='block';
}
var lst;
function chosen(l) {
    var word = document.getElementById("word");
    lst = randomize(l);
    word.innerText = lst[ind];
}
var next = document.getElementById("next").addEventListener('click', ()=> {
    ind += 1;
    if (ind >= lst.length) {
        ind = 0;
    }
    word.innerText = lst[ind];
});
var correct = document.getElementById("correct").addEventListener('click', ()=> {
    ind += 1;
    if (ind >= lst.length) {
        ind = 0;
    }
    let points = document.getElementById("score");
    score += 1;
    points.innerText = score;
    word.innerText = lst[ind];
});
