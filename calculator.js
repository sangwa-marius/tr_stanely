function add(...nums){
    return nums.reduce((a,b)=>a+b);
}


function sub(...nums){
    return nums.reduce((a,b)=>a-b);
}


function mul(...nums){
    return nums.reduce((a,b)=>a*b);
}



modules.exports = [
    add,sub,mul
]


