class Player{
    #points
    #quiz
    #name
    #index

    constructor(name, index, quiz, points){
        this.set_name(name)
        this.set_index(index)
        this.set_quiz(quiz)
        this.set_points(points)
    }

    set_name(name){
        this.#name = name
    }

    set_index(index){
        this.#index = index
    }

    set_quiz(quiz){
        this.#quiz = quiz
    }

    set_points(points){
        this.#points = points
    }

    get_name(){
        return this.#name
    }
    get_index(){
        return this.#index
    }
    get_quiz(){
        return this.#quiz
    }
    get_points(){
        return this.#points
    }

    compare(player_points, player_index){
        if(this.get_points() > player_points){
            return this.get_index()
        }
        else{
            return player_index
        }
    }

}