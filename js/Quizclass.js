class Quizclass {
    #questions;
    #answers;
    #correct_answer;

    constructor(questions, answers, correct_answer) {
        this.SetQuestions(questions);
        this.SetAnswers(answers);
        this.SetCorrect_answer(correct_answer);
    }

    getQuestions() {
        return this.#questions;
    }

    getAnswers() {
        return this.#answers;
    }

    getCorrect_answers() {
        return this.#correct_answer;
    }

    SetAnswers(answers) {
        this.#answers = answers;
    }

    SetQuestions(questions) {
        this.#questions = questions;
    }

    SetCorrect_answer(correct_answer) {
        this.#correct_answer = correct_answer;
    }

}