class Quizclass {
    #questions;
    #answers;
    #correct_answer;
    #types;

    constructor(questions, answers, correct_answer, types) {
        this.SetQuestions(questions);
        this.SetAnswers(answers);
        this.SetCorrect_answer(correct_answer);
        this.SetTypes(types);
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

    getTypes(){
        return this.#types;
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

    SetTypes(types){
        this.#types = types;
    }

}