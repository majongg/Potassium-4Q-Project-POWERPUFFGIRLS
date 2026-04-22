let lyrics = [];
let index = 0;
let score = 0;
const QUESTIONS = 10;

// ===== SONG DATA (same as yours) =====
const easy = [
 { blank: "Love Story - 'Romeo, take me somewhere we can _'", answer: "be alone" },
 { blank: "From the Start - 'But I've loved you from the _'", answer: "start" },
 { blank: "Buwan - 'Sa ilalim ng puting _'", answer: "ilaw" },
 { blank: "Iris - 'And I'd give up forever to _ you'", answer: "touch" },
 { blank: "Tensionado - 'At kung 'di malinaw, puwedeng bang wag kang _? '", answer: "sumigaw" },
 { blank: "Tala - 'Ang ningning nang 'yong mga mata'y nakita ko sa mga _'", answer: "tala" },
 { blank: "Waltz of Four Left Feet - 'Sapat na sa'kin ang ganito, ang _ ka sa malayo'", answer: "pagmasdan" },
 { blank: "Man Who Can't Be Moved - 'Going back to the corner, where I first _ you'", answer: "saw" },
 { blank: "Chinito - 'Mapapansin mo ba, kaya ang _ ko?'", answer: "tulad" },
 { blank: "Maybe This Time - 'Two old friends, meet again wearing _ faces'", answer: "older" }
];

const medium = [
 { blank: "Japanese Denim - 'I'm not wearing _'", answer: "japanese denim" },
 { blank: "Panalangin - 'Panalangin ko sa habang _'", answer: "buhay" },
 { blank: "You'll Be In My Heart - 'For one's so small you seem so _'", answer: "strong" },
 { blank: "Pusong Ligaw - 'Ikaw ang _, na nais kung makamtan'", answer: "pangarap" },
 { blank: "Same Ground - 'Why am I the only one standing, _ on the same ground'", answer: "stranded" },
 { blank: "Kalapastangan - 'Mamamatay akong nakangiti, kapag ikaw ang nasa aking _'", answer: "tabi" },
 { blank: "Burn Out - 'Dahil katulad mo, ako rin ay _'", answer: "nagbago" },
 { blank: "Piano Man - 'But it's sad and it's sweet and i knew it _'", answer: "complete" },
 { blank: "Love - 'I used to think that I was fine enough... wasn't _ enough'", answer: "wild" },
 { blank: "I Thought I Saw Your Face Today - '...I just turned my _ away'", answer: "head" }
];

const hard = [
 { blank: "Bed Chem - 'You and I got that bed _'", answer: "chemistry" },
 { blank: "Yellow - 'Look at the stars, look how they shine for _'", answer: "you" },
 { blank: "Kiss Me - 'Kiss me out of the _'", answer: "bearded barley" },
 { blank: "Sagip - 'Handa akong manatili hanggang sa'yong _'", answer: "pagkalma" },
 { blank: "I Wanna Be Yours - 'I wanna be your _, breathin' your dust'", answer: "vacuum cleaner" },
 { blank: "Ako Nalang - '...how I wish you let me _'", answer: "know" },
 { blank: "Padaba Taka - 'Kamusta ang byahe? _ kadaw?'", answer: "napagal" },
 { blank: "The One That Got Away - 'Used to steal your parent's _'", answer: "liquor" },
 { blank: "Who Knows - 'I'll probably be a _ of your time'", answer: "waste" },
 { blank: "Count on Me - '...middle of the _'", answer: "sea" }
];

// ===== USER =====
function saveUser(e){
  e.preventDefault();
  let username = document.forms["player-form"]["username"].value.trim();
  localStorage.setItem("username", username);
  window.location.href = "tutorial.html";
}

function resetUser(){
  localStorage.removeItem("username");
  localStorage.removeItem("level");
  window.location.href = "index.html";
}

// ===== MENU =====
function loadTutorial(){
  let username = localStorage.getItem("username");
  if(!username){
    window.location.href = "index.html";
  } else {
    document.getElementById("greetings").innerText = "Hello, " + username + "!";
  }
  loadLeaderboard();
}

function chooseLevel(level){
  localStorage.setItem("level", level);
  window.location.href = "game.html";
}

// ===== GAME =====
function startGame(){
  let level = localStorage.getItem("level");
  if(!level){
    window.location.href = "tutorial.html";
    return;
  }

  index = 0;
  score = 0;

  if(level == "easy") lyrics = [...easy];
  if(level == "medium") lyrics = [...medium];
  if(level == "hard") lyrics = [...hard];

  showLyric();
}

function showLyric(){
  if(index >= QUESTIONS){
    endGame();
    return;
  }

  document.getElementById("lyric").innerText = lyrics[index].blank;
  document.getElementById("answer").value = "";
  document.getElementById("msg").innerText = "";
}

function submitAnswer(){
  let user = document.getElementById("answer").value.toLowerCase().trim();
  let correct = lyrics[index].answer.toLowerCase();

  if(user == correct){
    score++;
    document.getElementById("msg").innerText = "Correct!";
  } else {
    document.getElementById("msg").innerText = "Wrong! " + lyrics[index].answer;
  }

  index++;
  setTimeout(showLyric, 1000);
}

function saveScore(){

  let username = localStorage.getItem("username");
  let leaderboard = JSON.parse(localStorage.getItem("leaderboard"));

  if(leaderboard == null){
    leaderboard = [];
  }

  let found = false;

  // CHECK if user already exists
  for(let i = 0; i < leaderboard.length; i++){
    if(leaderboard[i].name == username){

      // UPDATE ONLY if new score is higher
      if(score > leaderboard[i].score){
        leaderboard[i].score = score;
      }

      found = true;
      break;
    }
  }

  // ADD if new user
  if(found == false){
    leaderboard.push({
      name: username,
      score: score
    });
  }

  // SORT highest to lowest
  leaderboard.sort(function(a, b){
    return b.score - a.score;
  });

  // KEEP ONLY TOP 3 USERS
  leaderboard = leaderboard.slice(0, 3);

  localStorage.setItem("leaderboard", JSON.stringify(leaderboard));
}
function loadLeaderboard(){
  let leaderboard = JSON.parse(localStorage.getItem("leaderboard"));
  let output = "";

  if(!leaderboard){
    output = "No scores yet";
  } else {
    for(let i = 0; i < leaderboard.length; i++){
      output += (i+1) + ". " + leaderboard[i].name +
                " - " + leaderboard[i].score + "<br>";
    }
  }

  document.getElementById("leaderboard").innerHTML = output;
}

// ===== END GAME =====
function endGame(){
  saveScore();

  document.getElementById("result").innerHTML =
    "<h2>Game Over</h2>" +
    "<p>Score: " + score + "/" + QUESTIONS + "</p>" +
    "<button onclick='window.location.href=\"tutorial.html\"'>Back to Menu</button>";
}