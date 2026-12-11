var path = window.location.pathname//get html filename
var segments = path.split('/')// path --> lista
var name = segments.pop()//segments --> utolsó tag

console.log(name)

//Olyan mint az if csak akkor használandó ha sok lenne az else-if
//switch(valtozo_nev) case ERTEK: --> break kell vagy nem áll meg az első igaz érték után
switch(name){
    case "daily.html":
        localStorage.setItem("category", -1)
        break

    case "videogames.html":
        localStorage.setItem("category", 15)
        break

    case "sports.html":
        localStorage.setItem("category", 21)
        break

    case "celebrities.html":
        localStorage.setItem("category", 26)
        break
}