var questions = []
var answers = []
var correct_answer = []


async function create_Quizclass(Quizobject){
    try{

        var response = await fetch("https://opentdb.com/api.php?amount=3")
        var data
        data = await response.json()
        data = await data.results

    }
    catch(err){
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

izgalmas_quiz = new Quizclass([],[],[])
create_Quizclass(izgalmas_quiz)

setTimeout(() => {
    console.assert(izgalmas_quiz.getQuestions() === questions, "Hiba a kérdések tárolásában!")
    console.assert(izgalmas_quiz.getAnswers() === answers, "Hiba a válaszok tárolásában!")
    console.assert(izgalmas_quiz.getCorrect_answers() === correct_answer, "Hiba a helyes válaszok tárolásában!")
}, 1000)

//Próbáld meg valós kvíz adatokkal feltölteni a Player class-t majd, vagyis a Player osztály quiz változója az egy létező napi quiz legyen