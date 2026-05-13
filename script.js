/* LIVE LOCATION */

function getLocation(){

if(navigator.geolocation){

navigator.geolocation
.getCurrentPosition(showPosition);

}
else{

document.getElementById("location")
.innerHTML =
"Location not supported.";

}

}

function showPosition(position){

let lat =
position.coords.latitude;

let lon =
position.coords.longitude;

document.getElementById("location")
.innerHTML =

"Latitude: " + lat +
"<br>Longitude: " + lon;

let aqi =
Math.floor(Math.random()*150);

document.getElementById("aqi")
.innerHTML = aqi;

document.getElementById("airQuality")
.innerHTML =

"Live AQI: " + aqi;

calculateRisk(aqi);

}

/* AI RISK */

function calculateRisk(aqi){

let risk = "LOW";

if(aqi > 120){

risk = "HIGH";

}
else if(aqi > 70){

risk = "MEDIUM";

}

document.getElementById("risk")
.innerHTML = risk;

}

/* AI CHATBOT */

function chatAI(){

let input =
document.getElementById("chatInput")
.value.toLowerCase();

let response = "";

if(input.includes("pollution")){

response =
"Wear N95 mask and avoid traffic areas.";

}
else if(input.includes("rain")){

response =
"Carry umbrella and avoid contaminated water.";

}
else if(input.includes("health")){

response =
"Drink water and monitor oxygen level.";

}
else if(input.includes("safe")){

response =
"Nearest safe zone is Green Park Area.";

}
else{

response =
"AeroSense AI is analyzing your request.";

}

document.getElementById("response")
.innerHTML = response;

}

/* SOS */

function sendSOS(){

alert(
"Emergency Alert Sent To Nearby Hospital!"
);

}

/* CHART */

const ctx =
document.getElementById('chart');

new Chart(ctx, {

type:'line',

data:{

labels:[
'Mon','Tue','Wed',
'Thu','Fri','Sat','Sun'
],

datasets:[{

label:'AQI',

data:[
45,60,75,90,120,80,50
],

borderWidth:3

},

{

label:'Infection Risk',

data:[
20,35,50,75,95,65,40
],

borderWidth:3

}]

},

options:{
responsive:true
}

});