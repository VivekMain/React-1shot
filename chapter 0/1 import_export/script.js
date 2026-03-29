import { arr } from "./test.js";

import username from './test.js' 
console.log("username (export-default) : "+username);
console.log("arr (export-name) : "+arr);




// 2 types of export:
// name
// default 


// name (strict)
// 1. Need to be the same name of the var, when import
// 2. {} braces when import
// eg: export let arr=[1,2,4];          -->         import { arr } from "./test";

// default(non-strict)
// 1. can change the name of var,... when import

