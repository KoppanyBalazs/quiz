var path = window.location.pathname
var segments = path.split('/')
var name = segments.pop()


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