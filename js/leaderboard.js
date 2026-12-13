var players = []
var tbody = document.querySelector("tbody")

async function connect(){
    let p_response//players response
    let p_data//players data
    let q_response//quiz response
    let q_data//quiz data

    let output = []
    try{
        p_response = await fetch("https://reeldev.hu/api/6b127f11e975e589615402/quiz_players")
        q_response = await fetch("https://reeldev.hu/api/6b127f11e975e589615402/daily_quizes")
        p_data = await p_response.json()
        q_data = await q_response.json()

        if(q_data.length > 0 && p_data.length > 0 ){
            p_data.forEach(element => {
                console.log(element.quiz == q_data[q_data.length - 1].time)
                if(element.quiz == q_data[q_data.length - 1].time){
                    output.push(new Player(element.name, output.length, element.quiz, element.points))
                }
            });
        }
    }
    catch(error){
        alert(error)//Modal
    }
    return output
}

async function create_table_content(){
    players = await connect()
    console.log(players)
    if(players.length > 0){
        let tmp
        let switch_index

        for(let i = players.length; i > 1; i--){//túlbonyolított bubble sort (menőbb)
            for(let j = 1; j < i; j++){
                switch_index = players[j].compare(players[j - 1]) //összehasonlítja azt, hogy a két Player class közül melyiknek van több pontja 
                if(switch_index == j - 1){//ha a players[j + 1]-nek nagyobb a pontszáma akkor cserélni kell
                    tmp = players[j - 1]
                    players[j - 1] = players[j]
                    players[j - 1].set_index(j - 1)
                    
                    players[j] = tmp
                    players[j].set_index(j)
                }
            }
        }

        tbody.innerHTML = ""
        for(let i = 0; i < players.length; i++){
            tbody.innerHTML += 
                `
                <tr>
                    <th scope = "row">${i + 1}</th>
                    <td>${players[i].get_points()}</td>
                    <td>${players[i].get_name()}</td>
                </tr>
                `
        }
    }
    else{
        tbody.innerHTML = `<tr><th colspan = "3" class = "fs-5">Nobody solved todays quiz yet, you can be the first!</th></tr>`
    }
}

create_table_content()