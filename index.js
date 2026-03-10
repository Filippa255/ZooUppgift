
 const rows = document.querySelectorAll("table tr"); //väljer alla tr i tabellen

rows.forEach(row => { //för varje rad och lyssnar på eventet "mouseenter" och då blir bakgrunden rosa
    row.addEventListener("mouseenter", () => {
        row.querySelectorAll("td").forEach(cell => {
            cell.style.backgroundColor = "white";
           
        });
    });

    row.addEventListener("mouseleave", () => {
        row.querySelectorAll("td").forEach(cell => {
            cell.style.backgroundColor = ""; // återställ när musen lämnar
        });
    });  
});


const comments = [
    "Påsk med Bamse! Kom och fira påsk med oss!",
    "Pannkaksfrukost varje lördag!",
    "Invigning av nya HögHöjdsBanan!"

];

const commentImages = [
    "Images/bamse.webp",
    "Images/pannkakor.jpg",
    "Images/höghöjdsban.webp"
];

let current = 0;

function showComment() {
    document.getElementById("sliderComment").textContent = comments[current];

    document.getElementById("sliderImage").src = commentImages[current];
}

function nextComment() {
    current = (current + 1) % comments.length; //går till nästa, % comments.length -> modulus, om vi når slutet sp loopar den
    showComment();
}

function prevComment() {
    current = (current - 1 + comments.length) % comments.length; //går bakåt, loopar
    showComment();
}

//visa första kommentaren direkt
showComment();
