//navigation accessing.
let navigation = document.getElementById("navigationId");
navigation.style.margin = "auto";

// ul stayling
let ulLisst = document.getElementsByClassName("menu");
ulLisst[0].style.display = "flex";

//li stayling
let liTag = document.getElementsByClassName("listT");
console.log(liTag);
for (i = 0; i < liTag.length; i++) {
    liTag[i].style.color = "red";
    liTag[i].style.padding = "15px";
    liTag[i].style.border = "1px solid grey";
    liTag[i].style.backgroundColor = "blue";
    liTag[i].style.color = "white";
    liTag[i].style.marginLeft = "5px";
    liTag[i].style.borderRadius = "15px";
    liTag[i].style.listStyle = "none";
    liTag[i].style.textTransform = "capitalize";
}
// ol stayling
let olLisst = document.getElementsByClassName("limenu");
olLisst[0].style.display = "none";

// functions
let isdisplayed = false;
function display() {
    if (isdisplayed) {
        // ol stayling
        let olLisst = document.getElementsByClassName("limenu");
        olLisst[0].style.display = "none";
        isdisplayed = false;
    } else {
        // ol stayling
        let olLisst = document.getElementsByClassName("limenu");
        olLisst[0].style.position = "absolute";
        olLisst[0].style.marginTop = "20px";
        olLisst[0].style.display = "block";

        //  inside li
        let liTagInside = document.getElementsByClassName("insideli");
        console.log(liTag);
        for (i = 0; i < liTagInside.length; i++) {
            liTagInside[i].style.color = "red";
            liTagInside[i].style.padding = "15px";
            liTagInside[i].style.marginTop = "5px";
            liTagInside[i].style.border = "1px solid grey";
            liTagInside[i].style.backgroundColor = "blue";
            liTagInside[i].style.color = "white";
            liTagInside[i].style.marginLeft = "5px";
            liTagInside[i].style.borderRadius = "5px";
            liTagInside[i].style.listStyle = "none";
            liTagInside[i].style.textTransform = "capitalize";
            isdisplayed = true;
        }
    }
}

// service and paragraph.,about page.
let p = document.getElementById("para1");
console.log(p);
let ispOn = true;
function paradisplay() {
    if (ispOn) {
        p.style.display = "none";
        ispOn = false;
    } else {
        p.style.display = "block";
        ispOn = true;
    }
}

let isabtOn = true;
function aboutpagedisplay() {
    if (isabtOn) {
        p.style.display = "none";
        isabtOn = false;
    } else {
        p.style.display = "block";
        isabtOn = true;
    }
}

// accessing the function by events
let servv = document.getElementById("serv");
servv.onclick = paradisplay;

let about = document.getElementById("abt");
about.addEventListener("click", aboutpagedisplay);

// preventing the default behaviour
let al = document.getElementById("linkIndex");
al.onclick = preventfun;

function preventfun(e) {
    e.preventDefault();
    al.textContent = "please, waiting....";
}

// login page
let loginnew = document.getElementById("atag");
loginnew.onclick = validate;

// form validation
let namev = document.getElementById("name");
let pswv = document.getElementById("pwd");
function validate(e) {
    if (namev.value === "") {
        e.preventDefault();
        alert("Enter name");
    } else if (pwd.value === "") {
        e.preventDefault();
        alert("Enter password");
    } else if(namev.value === "Endris" && pswv.value == 1234){
      let p = document.getElementById("para");
      p.innerText = "You successfull login!!!";
      p.style.color = "green";
        // alert("You successfull login!!!");
    } else {
      e.preventDefault();
      let p = document.getElementById("para");
      p.innerText = "Incorrect password or username!!";
      p.style.color = "red";
    }
    
}
