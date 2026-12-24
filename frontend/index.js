
const BASE_URL = 'https://firstdynamicapp.onrender.com'

const nameResponse = await fetch(`${BASE_URL}/api?query1=name`)
const title = await nameResponse.json()
const titleEl = document.getElementById('title-el')
titleEl.textContent = title

async function eduRender(){
    const eduResponse = await fetch(`${BASE_URL}/api?query2=education`)
    const education = await eduResponse.json()
    console.log(education[0])
    const{highSchool, underGrad, masters} = education[0]
    eduBox.textContent = `I completed High Schoolin from ${highSchool}, UnderGraduation from ${underGrad} and currently persuing my masters from ${masters}. :)`

}

async function skillRender(){
    const skillsResponse = await fetch(`${BASE_URL}/api?query2=skills`)
    const skills = await skillsResponse.json()
    skillBox.textContent = skills
    
}


const eduBox = document.getElementById('edu-p')
const skillBox = document.getElementById('skill-p')

const eduEl = document.getElementById('education-el')
const skillsEl = document.getElementById('skills-el')

eduEl.addEventListener('click', eduRender)
skillsEl.addEventListener('click', skillRender)
