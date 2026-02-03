const checkvowel =(a)=> {
   
   let count=0;
   if (typeof a !=='string'){
      console.log("anna please enter string")
      return null;
   }
   let vowel=['a','e','i','o','u']
   a=a.toLowerCase();
for( let char of a) {
   
   if(vowel.includes(char)) {
      count+=1;
   }
}
    return count; 
}


console.log(checkvowel('aayushi'))