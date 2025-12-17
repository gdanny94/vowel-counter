function getCount(str) {
  //given a string of lowercase chars
  //count all vowels and return num
  //millie= 2
  //split string
  //filter vowels
  //add them
  
  let v = ['a','e','i','o','u']
  let filter = str.split('').filter(x => v.includes(x)).length
  
  
  
  return filter;
}
console.log(getCount('millie'))//3