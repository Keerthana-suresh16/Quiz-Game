const quesJSON = [
  {
      correctAnswer: 'Three',
      options: ['Two', 'Three', 'Four', 'Five'],
      question:
        "How many pieces of bun are in a Mcdonald's Big Mac?",
    },
    {
      correctAnswer: 'L. Frank Baum',
      options: ['Suzanne Collins', 'James Fenimore Copper', 'L. Frank Baum', 'Donna Leon'],
      question:
        "Which author wrote 'The Wonderful Wizard of Oz?",
    },
    {
      correctAnswer: 'Atlanta United',
      options: ['Atlanta United', 'Atlanta Impact', 'Atlanta Bulls', 'Atlanta Stars'],
      question:
        "Which of these is a soccer team based in Atlanta?",
    },
    {
      correctAnswer: 'A Nanny',
      options: ['A Sow', 'A Liones', 'A Hen', 'A Nanny'],
      question:
        "A female goat is known as what?",
    },
   {
  correctAnswer: 'Mercury',
  options: ['Venus', 'Earth', 'Mercury', 'Mars'],
  question: 'Which planet is closest to the Sun?',
},
{
  correctAnswer: 'Oxygen',
  options: ['Hydrogen', 'Oxygen', 'Carbon Dioxide', 'Nitrogen'],
  question: 'Which gas do humans need to breathe to survive?',
},
{
  correctAnswer: 'Asia',
  options: ['Africa', 'Europe', 'Asia', 'Australia'],
  question: 'Which is the largest continent in the world?',
},
];
    
    
    
    let score=0;
    let currentQuestion=0;
    const totalScore=quesJSON.length;
    // getting elements from html
  const questionEl=document.getElementById("question");
  const optionEl=document.getElementById("options");
  const scoreEl=document.getElementById("score");
  const nextEl=document.getElementById('next');
  showQuestion();

  nextEl.addEventListener("click",()=>{
    scoreEl.textContent=`Score: ${score} / ${totalScore}`;
    nextQuestion();
  });
  function showQuestion(){
  //destructuring the questionObj
    const {correctAnswer,options,question,}=quesJSON[currentQuestion];

    //setting question content
  questionEl.textContent=question;
    //shuffling of the options
   const shuffledOptions=shuffleOptions(options);
   shuffledOptions.forEach((opt)=>{
    //creating button and appending it to the option div
  
    const button=document.createElement('button');
    button.textContent=opt;
    optionEl.appendChild(button);
 
  //Event handling on button
  button.addEventListener("click",()=>{
    if(opt===correctAnswer){
      score++;
    }else{
      score=score - 0.25;
    }
    //console.log(score);
    scoreEl.textContent=`Score: ${score} / ${totalScore}`;
    nextQuestion();
  });
   });
  }
  //moving to next Question by checking is it last question or not
function nextQuestion(){
  currentQuestion++;
  //console.log(currentQuestion);
  optionEl.textContent="";
  if(currentQuestion>=quesJSON.length){
    questionEl.textContent="Quiz Completed!!"
    nextEl.remove();
  }else{
    showQuestion();
  }
}

//Shuffling the options
   function shuffleOptions(options){
    for(let i=options.length-1;i>0;i--){
      const j=Math.floor(Math.random()*i+1);
      [options[i],options[j]]=[options[j],options[i],];
   
    }
    return options;
   }
   shuffleOptions([1,2,3,4,5]);