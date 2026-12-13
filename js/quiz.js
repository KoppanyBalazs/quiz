const points = document.querySelectorAll(".points")
const exit_modal = new bootstrap.Modal("#myModal")
const error_modal = new bootstrap.Modal("#errorModal")

var pont = 0
var time = 0
var time_interval = null
var i = -1

var can_answer = true
var len = (localStorage.getItem("kerdesekSzama") != undefined) ? localStorage.getItem("kerdesekSzama") : 5
var cat = localStorage.getItem("category")
var diff = (localStorage.getItem("nehezseg") != undefined) ? localStorage.getItem("nehezseg") : "medium"
var type = (localStorage.getItem("questiontype") != undefined) ? localStorage.getItem("questiontype") : ""
var time_of_quiz

var quiz = new Quizclass([], [], [], [])

async function get_quiz(){
    let response
    let data
    let results
    let answers = []
    let correct_answers = []
    let questions = []
    let types = []
    try {
        if(cat == -1){//Ha napi kvíz

            response = await fetch("https://reeldev.hu/api/6b127f11e975e589615402/daily_quizes")
            data = await response.json()
            time_of_quiz = data[data.length - 1].time

            if(data.length < 1 || Date.now() - time_of_quiz >= 86400000){//Ha nincs a mai napra kvíz

                response = await fetch("https://opentdb.com/api.php?amount=10&difficulty=medium")
                data = await response.json()
                let to_send = await data.results
                time_of_quiz = Date.now()

                response = await fetch("https://reeldev.hu/api/6b127f11e975e589615402/daily_quizes", {
                    method: "POST",
                    headers: {
                        "Content-type": "application/json"
                    },
                    body: JSON.stringify({
                        "time" : time_of_quiz,
                        "results" : to_send
                    })
                })

            }
            results = data[data.length - 1].results
            len = results.length
            time = len * 10
        }
        else{//Ha bármelyik másik kvíz
            response = await fetch(`https://opentdb.com/api.php?amount=${len}&category=${cat}&difficulty=${diff}` + ((type != "") ? `&type=${type}` : type))
            data = await response.json()
            results = data.results
        }

        //Quizclass létrehozása
        for(let j = 0; j < len; j++){

            let tmp = results[j].incorrect_answers.slice()
            tmp.push(results[j].correct_answer)
            shuffle(tmp)
            answers.push(tmp)

            correct_answers.push(results[j].correct_answer)

            questions.push(results[j].question)

            types.push(results[j].type)
        }
        console.log("fut")

        quiz.SetAnswers(answers)
        quiz.SetCorrect_answer(correct_answers)
        quiz.SetQuestions(questions)
        quiz.SetTypes(types)
    }
    catch(error){
        if(data.response_code == 1){
            document.querySelector(".error").innerHTML = "There are not enough available questions with the current settings, please change them!"
        }
        else{
            document.querySelector(".error").innerHTML = error
        }
        error_modal.show()
    }
    next_question(-1)
}

//Stack overflow my goat
function shuffle(array) {
    for (var i = array.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var temp = array[i]
        array[i] = array[j]
        array[j] = temp;
    }
}

function next_question(j){
    if(j > -1 && can_answer){
        let btn = document.querySelector(`.v-${j}`)
        if (btn.innerHTML == quiz.getCorrect_answers()[i]) {
            pont += (cat == -1 ) ? (time) : 1
            btn.style.backgroundColor = "#22b35e"
            btn.style.borderColor = "#22b35e"
        }
        else {
            btn.style.backgroundColor = "#a73c3c"
            btn.style.borderColor = "#a73c3c"
        }
    }
    else if(j == -1 && cat == -1){//Ha most hozom létre az első kérdést és a kategória a napi kvíz
        time_interval = setInterval(() => {
            time--
            document.querySelector(".min").innerHTML = ((parseInt(time / 60) > 0) ? parseInt(time / 60) : "00")
            document.querySelector(".sec").innerHTML = ((time % 60 > 0) ? time % 60 : "00")
        }, 1000)
    }

    if(can_answer){
        can_answer = false
        i++
        points[0].innerHTML = ((cat == -1) ? `${pont}/${len * (len * 10)}` : `${pont}/${len}`)

        if(i < len){
            setTimeout(() => create_questions(), 1500)
        }
        else if(i >= len || time <= 0){
            points[1].innerHTML = ((cat == -1) ? `${pont}/${len * (len * 10)}` : `${pont}/${len}`)
            clearInterval(time_interval)
            time_interval = null
            exit_modal.show()
        }
    }
}

function create_questions(){
    can_answer = true
    let answers = quiz.getAnswers()[i]
    document.querySelector(".gamearea").innerHTML =
        `
        <h2 class="text-center py-5 fs-1">Question ${i + 1}:</h2>
        <h3 class="text-center py-5 fs-1 kerdes">${quiz.getQuestions()[i]}</h3>
        <div class="row pt-5 gap-4">
            <button type="button" onclick = "next_question(${0})" class="btn btn-lg col py-4 my-2 valasz v-${0}">${answers[0]}</button>
            <button type="button" onclick = "next_question(${1})" class="btn btn-lg col py-4 my-2 valasz v-${1}">${answers[1]}</button>
        </div>
        `
        + ((quiz.getTypes()[i] == "multiple") ?
            `
        <div class="row pt-5 gap-4 pb-5">
            <button type="button" onclick = "next_question(${2})" class="btn btn-lg col py-4 my-2 valasz v-${2}">${answers[2]}</button>
            <button type="button" onclick = "next_question(${3})" class="btn btn-lg col py-4 my-2 valasz v-${3}">${answers[3]}</button>
        </div>
        ` : ``
        )
}

async function add_player(input) {//Új játékos hozzáadása
    let response
    let data
    let can_add = false
    let names = []
    try{
        response = await fetch("https://reeldev.hu/api/6b127f11e975e589615402/quiz_players")
        data = await response.json()

        if(data.length < 1){
            can_add = true
        }
        else{
            data.forEach(element => {
                if(element.quiz == time_of_quiz){
                    names.push(element.name)
                }
            });

            if(names.includes(input.value)){
                can_add = false
            }
            else{
                can_add = true
            }
        }

        if(can_add){
            response = await fetch("https://reeldev.hu/api/6b127f11e975e589615402/quiz_players", {
            method: "POST",
            headers: {
                "Content-type": "application/json"
                },
            body: JSON.stringify({
                "quiz" : time_of_quiz,
                "name" : input.value,
                "points" : pont * time
                })
            })
        }
        else{
            input.classList.remove("is-valid")
            input.classList.add("is-invalid")
            document.querySelector(".send").disabled = false
        }
    }
    catch(error){
        document.querySelector(".error").innerHTML = error
        error_modal.show()
    }
}

get_quiz()

document.querySelector(".send").addEventListener("click", () => {
    let input = document.querySelector(".name")
    if(input.value.length < 4 || input.value.length > 20){
        input.classList.remove("is-valid")
        input.classList.add("is-invalid")
        document.querySelector(".send").disabled = false
    }
    else{
        input.classList.remove("is-invalid")
        input.classList.add("is-valid")
        document.querySelector(".send").disabled = true

        add_player(input)
    }
})  