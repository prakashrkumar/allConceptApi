const e = require("express")

const API_URL="http://localhost:3000/api/Uers"

const logForm=document.querySelector("#loginForm")
const registerForm=document.querySelector("#registerForm")

if(registerForm){
    registerForm.addEventListener("submit",async(e)=>{
        e.preventDefault()
        const username=document.querySelector("#registerUser").value
        const email=document.querySelector("#registerEmail").value
        const password=document.querySelector("#registerPassword").value

        const res=await fetch(`${API_URL}/register`,{
            method:"POST",
            headers:{"content-Type":"appliaction/json"},
            body:JSON.stringify({username,email,password})

        })

        const data=await res.json()
        if(res.ok){
         alert("Registration successful. you can login.")
         window.location.href="index.html"
        }
        else{
            alert(data.message || "Registration failed")

        }

    })

}



if(logForm){
     logForm.addEventListener("submit",async(e)=>{
        e.preventDefault()

        const username=document.querySelector("#loginUser").value
        
        const password=document.querySelector("#loginPassword").value

        const res=await fetch(`${API_URL}/login`,{
            method:"POST",
            headers:{"content-Type":"application/json"},
            body:JSON.stringify({username,password})

        })

        const data=await res.json()
        if(res.ok){
         localStorage.setItem("token",data.token)
         window.location.href="students.html"
        }
        else{
            alert(data.message || "Login failed")

        }
     })

}

