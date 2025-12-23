const a=10;
function abc(){
    a=9
    console.log(a)
}
abc()                 // type error

const a=10
const a=10
a=10
console.log(a)        // syntax error

const a=10
    function f(){
        const a=9
        console.log(a)
    }
    f()
    console.log(a)        // 9
                          // 10