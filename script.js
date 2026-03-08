function aiImprove(text){

let improved=text

improved=improved.replace("worked on","developed and implemented")
improved=improved.replace("made","designed and developed")
improved=improved.replace("helped","collaborated in")

return improved
}


function generateResume(){

let name=document.getElementById("name").value
let email=document.getElementById("email").value
let phone=document.getElementById("phone").value
let summary=document.getElementById("summary").value
let skills=document.getElementById("skills").value
let experience=document.getElementById("experience").value

summary=aiImprove(summary)
experience=aiImprove(experience)

document.getElementById("rname").innerText=name
document.getElementById("remail").innerText=email
document.getElementById("rphone").innerText=phone

document.getElementById("rsummary").innerText=summary
document.getElementById("rskills").innerText=skills
document.getElementById("rexperience").innerText=experience

}

function downloadPDF(){

let element = document.getElementById("resume");

let opt = {
  margin: 0.5,
  filename: 'My_Resume.pdf',
  image: { type: 'jpeg', quality: 1 },
  html2canvas: { scale: 2 },
  jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
};

html2pdf().set(opt).from(element).save();

}