var questions = []
var answers = []
var correct_answer = []


async function create_Quizclass(Quizobject) {
    try {

        var response = await fetch("https://opentdb.com/api.php?amount=3")
        var data
        data = await response.json()
        data = await data.results

    }
    catch (err) {
        console.log("Hiba: " + err)
    }
    questions = []
    answers = []
    correct_answer = []
    data.forEach(result => {
        console.log(questions)
        questions.push(result.question)
        let tmp = result.incorrect_answers
        tmp.push(result.correct_answer)
        answers.push(tmp)
        correct_answer.push(result.correct_answer)
    });

    Quizobject.SetQuestions(questions)
    Quizobject.SetAnswers(answers)
    Quizobject.SetCorrect_answer(correct_answer)
}

izgalmas_quiz = new Quizclass([], [], [])
create_Quizclass(izgalmas_quiz)

setTimeout(() => {
    console.assert(izgalmas_quiz.getQuestions() === questions, "Hiba a kérdések tárolásában!")
    console.assert(izgalmas_quiz.getAnswers() === answers, "Hiba a válaszok tárolásában!")
    console.assert(izgalmas_quiz.getCorrect_answers() === correct_answer, "Hiba a helyes válaszok tárolásában!")
}, 1000)

var jatekos1 = new Player("Anna", 1, 1700000000000, 50);

console.assert(jatekos1.get_name() === "Anna", "Hiba a get_name() metódus működésében!");
console.assert(jatekos1.get_index() === 1, "Hiba a get_index() metódus működésében!");
console.assert(jatekos1.get_quiz() === 1700000000000, "Hiba a get_quiz() metódus működésében!");
console.assert(jatekos1.get_points() === 50, "Hiba a get_points() metódus működésében!");


jatekos1.set_name("Béla");
console.assert(jatekos1.get_name() === "Béla", "Hiba a set_name() metódus működésében!");

jatekos1.set_index(7);
console.assert(jatekos1.get_index() === 7, "Hiba a set_index() metódus működésében!");

jatekos1.set_quiz(1800000000000);
console.assert(jatekos1.get_quiz() === 1800000000000, "Hiba a set_quiz() metódus működésében!");

jatekos1.set_points(120);
console.assert(jatekos1.get_points() === 120, "Hiba a set_points() metódus működésében!");


var gyengebb = new Player("Cili", 2, 1700000000000, 30);
var erosebb = new Player("Dani", 3, 1700000000000, 90);

console.assert(gyengebb.compare(erosebb) === 2, "Hiba a compare() metódusban, mert a kevesebb pontú játékos indexét kellene visszaadnia (this a gyengébb)!");
console.assert(erosebb.compare(gyengebb) === 2, "Hiba a compare() metódusban, mert a kevesebb pontú játékos indexét kellene visszaadnia (a paraméter a gyengébb)!");

var egyenlo1 = new Player("Emil", 4, 1700000000000, 60);
var egyenlo2 = new Player("Fanni", 5, 1700000000000, 60);
console.assert(egyenlo1.compare(egyenlo2) === 5, "Hiba a compare() metódusban egyenlő pontszám esetén!");