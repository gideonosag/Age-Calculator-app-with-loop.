"use strict";

//  Users birthyears
const usersBirthYear = [1991, 1969, 2002, 2020];

for (let i = 0; i < usersBirthYear.length; i++) {
  function calc(currentYear) {
    return currentYear - usersBirthYear[i];
    
  }
  
 const result = calc(2026);
 console.log(result);
}
