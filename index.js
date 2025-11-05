const questions = [
    {
        category :"science",
        question : "Which planet is known as the red planet?",
        choices :["mars","venus","mercury"],
        answers :"mars"
    },

    {
        category :"social",
        question : "Which of the given countries is the largest?",
        choices :["british","India","china"],
        answers :"china"
    },

    {
        category :"maths",
        question : "What is the sum of 130+125+191",
        choices : ["335","456","446"],
        answers :"446"
    },

    {
        category :"computer science",
        question : "Which of the following is a volatile memory?",
        choices :["SSd","RAM","ROM"],
        answers :"RAM"
    }, 

    {
        category :"History",
        question : "The united states bought Alaska from which country",
        choices : ["asia","russia","japan"],
        answers :"russia"

    }

];

    function getRandomQuestions(questions){
    const random = Math.floor(Math.random() * questions.length);
    return questions[random]
}

function getRandomComputerChoice(choicesArray){
    const randomChoice = Math.floor(Math.random() * choicesArray.length);
      return choicesArray[randomChoice]
}

   function getResults(questionObject,computerChoice){
    if (computerChoice===questionObject.answers){
        return "Correct"
     }else{
        return `wrong answer. The correct answer is ${questionObject.answer}`;
    }

   }

   const question = getRandomQuestions(questions);
   console.log("Questions:", question.question);
   console.log("Choices:", question.choices);
   const computerChoice = getRandomComputerChoice(question.choices);
   console.log("Computer Choice:",computerChoice);
   const result = getResults(question,computerChoice);
   console.log("Results:",result)