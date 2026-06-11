function userSearch(){
    let username = document.getElementById("username").value.trim()

     if(username === ""){
        alert("Enter Username")
        return
    }

    document.getElementById("view-profile").innerHTML = "Loading..."
    getProfile(username)   

}
    document.getElementById("search").addEventListener("click",()=>{
    userSearch() 
})

document.getElementById("username").addEventListener("keydown",function(e){
    if(e.key === "Enter"){
        userSearch()
    }
})

async function getProfile(username) {
    try{
        let response = await fetch(`https://api.github.com/users/${username}`)
        let data = await response.json()
        
        if(data.message === "Not Found"){
            document.getElementById("view-profile").innerHTML = "User not found"
            return
        }

        if(data.name === null){
            data.name = data.login
        }

        if(data.bio === null){
            data.bio = "No bio available"
        }

        document.getElementById("view-profile").innerHTML = `<img src="${data.avatar_url}" /> <h2>${data.name}</h2>  <p>${data.bio}</p>  <p>Repos:${data.public_repos}</p>  <p>Followers:${data.followers}</p> <p>Following:${data.following}</p> <p><a href="${data.html_url}" target = "_blank">View Profile</a></p>`

    }catch(error){
        document.getElementById("view-profile").innerHTML = "Internet Error"
    }
}