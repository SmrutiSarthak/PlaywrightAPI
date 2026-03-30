import {test,expect} from "@playwright/test"

test("Post call example with token and booking id ", async function ({request}) 
{

    const authdata = {
         "username" : "admin",
         "password" : "password123"
                     }
const response=await request.post("https://restful-booker.herokuapp.com/auth",{headers:{"Content-Type":"application/json"},data:authdata})
console.log(response.status());
console.log(await response.json)

})