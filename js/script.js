let subject1=prompt("Enter the mark of subject 1:");
let subject2=prompt("Enter the mark of subject 2:");
let subject3=prompt("Enter the mark of subject 3:");
let subject4=prompt("Enter the mark of subject 4:");
let subject5=prompt("Enter the mark of subject 5:");

// calculate total

let totalMark = parseInt(subject1) + parseInt(subject2) + parseInt(subject3 )+ parseInt(subject4) + parseInt(subject5);
// calculate average
let averageMark =totalMark / 5 ;


//Grade calculation
let grade;

if(averageMark >= 90) 
{
    grade = "A+";
}
else if(averageMark >= 80 ) 
{
   grade = "A";

}
else if(averageMark >= 70 ) 
{
    grade = "B";

}
else if(averageMark >= 60) 
{
    grade = "C";

}
else if(averageMark >= 50 ) 
{
   grade = "D";

}
else
{
  grade = "F";

}

// Display the result

alert("Total Marks: " + totalMark + "\nAverage Marks: " + averageMark + "\nGrade: " + grade);

