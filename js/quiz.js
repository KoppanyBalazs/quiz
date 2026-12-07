const points = document.querySelectorAll(".points")
const exit_modal = new bootstrap.Modal('#myModal')

var pont = 0
var i = -1

var len = 2
var cat = localStorage.getItem("category")
var diff = "medium"
var type = ""
var response
var data
var answers

async function get_quiz(){
    //TODO: local storage-ből kivenni minden értéket
    try {
        if(cat == -1){
            response = await fetch("https://reeldev.hu/api/6b127f11e975e589615402/daily_quizes")
            data = await response.json()
            data = await data[data.length - 1]

            if(data.results == undefined || data.results.length < 1 || data.time - Date.now() >= 86400000){
                response = await fetch("https://opentdb.com/api.php?amount=10&difficulty=medium")
                data = await response.json()
                let to_send = await data.results
                console.log(to_send)

                response = await fetch("https://reeldev.hu/api/6b127f11e975e589615402/daily_quizes", {
                    method: "POST",
                    headers: {
                        "Content-type": "application/json"
                    },
                    body: JSON.stringify({
                        "time" : Date.now(),
                        "results" : to_send
                    })
                })

            }
            else{
                console.log("napi")
            }
        }
        else{

            response = await fetch(`https://opentdb.com/api.php?amount=${len}&category=${cat}&difficulty=${diff}` + ((type != "") ? `&type=${type}` : type))
            data = await response.json()

            if(data.response_code == 1){//Ha nem volt elég kérdés adott típusból (I/H vagy választós), mindkét típust engedi
                response = await fetch(`https://opentdb.com/api.php?amount=${len}&category=${cat}&difficulty=${diff}`)
                data = await response.json()
                //TODO toast vagy valami idk
            }
            data = await data.results
        }
    }
    catch(error){
        alert(error)//Majd valami bomba modal
    }
    next_question(-1)
}

//Stack overflow my goat
function shuffle(array){
    for (var i = array.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var temp = array[i]
        array[i] = array[j]
        array[j] = temp;
    }
}

function next_question(j){
    if(j > -1){
        let btn = document.querySelector(`.v-${j}`)
        if(btn.innerHTML == data[i].correct_answer){
            pont++
            btn.style.backgroundColor = "#22b35e"
            btn.style.borderColor = "#22b35e"
        }
        else{
            btn.style.backgroundColor = "#a73c3c"
            btn.style.borderColor = "#a73c3c"
        }
    }

    i++
    points[0].innerHTML = `${pont}/${len}`

    if(i < len){
        answers = data[i].incorrect_answers.slice()
        answers.push(data[i].correct_answer)
        shuffle(answers)
        setTimeout(() => create_questions(), 1500)
    }
    else{
        points[1].innerHTML = `${pont}/${len}`
        exit_modal.show()
    }
}

function create_questions(){
    console.log(data[i].correct_answer)
    document.querySelector(".gamearea").innerHTML = 
        `
        <h2 class="text-center py-5 fs-1 kerdes">${data[i].question}</h2>
        <div class="row pt-5 gap-4">
            <button type="button" onclick = "next_question(${0})" class="btn btn-lg col py-4 my-2 valasz v-${0}">${answers[0]}</button>
            <button type="button" onclick = "next_question(${1})" class="btn btn-lg col py-4 my-2 valasz v-${1}">${answers[1]}</button>
        </div>
        `
        + ((data[i].type == "multiple") ?
        `
        <div class="row pt-5 gap-4 pb-5">
            <button type="button" onclick = "next_question(${2})" class="btn btn-lg col py-4 my-2 valasz v-${2}">${answers[2]}</button>
            <button type="button" onclick = "next_question(${3})" class="btn btn-lg col py-4 my-2 valasz v-${3}">${answers[3]}</button>
        </div>
        ` : ``
        )
}

get_quiz()
