
//-------------------
//Get HTML Elements
//-------------------

//Get the play button
let playButton = document.getElementById("playButton");
//Get the status message
let statusMessage = document.getElementById("statusMessage");

let previousButton = document.getElementById("previousButton");
let nextButton = document.getElementById("nextButton");
let artistImage = document.getElementById("artistImage");
let audioPlayer = document.getElementById("audioPlayer");
let songTitle = document.getElementById("songTitle");
let artistName = document.getElementById("artistName");




//-------------
//Array
//-------------

//Store the Songs
let songs = [
"music/1.mp3",
"music/2.mp3",
"music/3.mp3",
"music/4.mp3",
"music/5.mp3",
"music/6.mp3"
]

let images = [
"images/1.jpg",
"images/2.jpg",
"images/3.jpg",
"images/4.jpg",
"images/5.jpg",
"images/6.jpg"
]

//------------
//Variables
//------------

//track what song we are on
let currentSong = 0;


//--------------
//EventListener
//--------------
playButton.addEventListener("click", playSong);

//------------
// Functions
//------------

//Make the playSong function
function playSong(){
if (audioPlayer.paused){
//loop through the songs array
for (let i = 0; i < songs.length; i++){
//find the currengt song
if(i == currentSong){
//set the audio file
audioPlayer.src = songs[i];
}
}

//play the song
audioPlayer.play();

//Chang button text
playButton.textContent = "Pause";

//show which song is playing
statueMessage.textContent = "Playing song" + (currentSong + 1);

}else{
//pause the song
audioPlayer.pause();

//chang button text
playButton.textContent = "Play";

//show message
statueMessage.textContent = "Song Paused";

}

}

//Next Button
function nextSong() {
//if we are inside the playlist AND not at the last song
if(currentSong >= 0 && currentSong < songs.length -1){
currentSong++;
}else{
currentSong = 0
}
updateSong();
}

function previousSong() {
//if we are above the first song AND inside the playlist
if(currentSong > 0 && currentSong < songs.length){
currentSong--;
}else{
currentSong = songs.length -1;
}
updateSong();
}

function updateSong () {
for (let i = 0; i < songs.length; i++){
    if (i == currentSong) {
        audioPlayer.src = songs[i];
        artistImage.src = images[i];
        songTitle.textContent = "Song " + (i + 1);
        artistName.textContent = "Artist " + (i + 1);
    }
 }

 audioPlayer.play();
 playButton.textContent = "Pause";
 statusMessage.textContent = "Playing Song " + (currentSong + 1);



}