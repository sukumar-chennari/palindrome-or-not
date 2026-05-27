// How do you check if a given string is a palindrome? Write a function isPalindrome to demonstrate.

function palindrome(str){
    let res=str.split('')
    console.log(res.reverse())
     res=res.reverse().join('')
    console.log(res)
    if(res==str){
        console.log('its palindrome')
    }else{
        console.log('not palindrome')
    }
    for(let i=0;i<str.length;i++){
        console.log(i)
    }
}


palindrome('abccbad')