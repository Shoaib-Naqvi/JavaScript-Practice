
//Reverse String
function reverse(str) {
    return str.split('').reverse().join('');
}
console.log(reverse("hello"));  



//LargestNum
function largestNum(arr) {
    return Math.max(...arr);
}
console.log(largestNum([2,4,5,6,10,15,3,1,4,5])); 



//Even and Odd Count
function evenOddCount(arr) {
    let even = arr.filter(num => num % 2 === 0).length;
    let odd = arr.length - even;
    return `even: ${even}, odd: ${odd}`;
}
console.log(evenOddCount([2,4,3,6,5,7,1]));  


//SumOfDigits
function sumOfDigits(num) {
    return num.toString().split('').reduce(( sum, digit) => 
        sum + Number(digit), 0);
}
console.log(sumOfDigits(1234));  



//Remove Duplicates
function removeDuplicates(arr) {
    return [...new Set(arr)];
}
console.log(removeDuplicates([1,2,2,3,4,4])); 



//Frequency Counter
function frequencyCount(arr) {
    let fr = {};
    arr.forEach(item => fr[item] = (fr[item] || 0) + 1);
    return fr;
}
console.log(frequencyCount(["a","b","a","c","b"])); 

