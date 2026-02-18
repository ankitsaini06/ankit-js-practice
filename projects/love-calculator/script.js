function calculateLove(){
    const name1 = document.getElementById("name1").value;
    const name2 = document.getElementById("name2").value;

    if( name1 === "" || name2 ===""){
        alert("Please enter name");
        return;
    }
    let lovepercent = Math.floor(Math.random()*101);

    let message = "";

    if(lovepercent > 80) {
        message = "Perfect Match! 💖";
    } else if (lovepercent > 50) {
        message = "Good Chemistry 😍";
    } else {
        message = "Friend zone 😅";
    }
    document.getElementById("result").innerHTML = name1 + " 💖 " + name2 + "<br>" + "Love Percentage: " + lovepercent + "%<br>" + message;

}