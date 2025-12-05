'use strict';
/*console.log(document.querySelector('.message').textContent);
document.querySelector('.message').textContent = '⛳ Start Playing..';

document.querySelector('.score').textContent = 19;
console.log((document.querySelector('.guess').value = 23));*/

let secreteNumber = Math.trunc(Math.random() * 20) + 1;

let score = 20;
let highscore = 0;

document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);
  //When guess has no input
  if (!guess) {
    document.querySelector('.message').textContent = 'No number!';
    //When guess is correct
  } else if (guess === secreteNumber) {
    document.querySelector('.message').textContent = 'Correct Number!';
    document.querySelector('body').style.backgroundColor = '#60b347';
    document.querySelector('.number').style.width = '30rem';
    document.querySelector('.number').textContent = secreteNumber;

    if (score > highscore) {
      highscore = score;
      document.querySelector('.highscore').textContent = highscore;
    }
  } else if (guess !== secreteNumber) {
    if (score > 1) {
      document.querySelector('.message').textContent =
        guess > secreteNumber ? 'Too high!' : 'Too Low!';
      score--;
      document.querySelector('.score').textContent = score;
    } else {
      document.querySelector('.message').textContent = '😭You Lost The Game!';
      document.querySelector('.score').textContent = 0;
    }
  }
  //When guess is wrong and too high
  //   else if (guess > secreteNumber) {

  //     //When guess is wrong and too low
  //   } else if (guess < secreteNumber) {
  //     if (score > 1) {
  //       document.querySelector('.message').textContent = 'Too low!';
  //       score--;
  //       document.querySelector('.score').textContent = score;
  //       //When player losses the game
  //     } else {
  //       document.querySelector('.message').textContent = '😭You Lost The Game!';
  //       document.querySelector('.score').textContent = 0;
  //     }
  //   }
  document.querySelector('.again').addEventListener('click', function () {
    score = 20;
    secreteNumber = Math.trunc(Math.random() * 20) + 1;
    document.querySelector('.score').textContent = score;
    document.querySelector('.message').textContent = 'Start guessing...';
    document.querySelector('.number').textContent = '?';
    document.querySelector('body').style.backgroundColor = '#222';
    document.querySelector('.number').style.width = '15rem';
    document.querySelector('.guess').value = '';
  });
});
