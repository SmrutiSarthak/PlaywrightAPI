import {test,expect} from "@playwright/test"

test("Test Get API", async function ({request}) {
const resp = await request.get("https://jsonplaceholder.typicode.com/posts/1")
const resbody=resp.body()
const respheaders = resp.headers()
const respjson = await resp.json()
const respstatus=resp.status()
const respstatustext=resp.statusText()
const respheadersarray=resp.headersArray()
/*
console.log(respstatus);
console.log(resbody);
console.log(respjson);
console.log(respheaders);
console.log(respheadersasarray);
console.log(respstatustext);
*/
expect(respstatus).toBe(200)
expect(respstatustext).toBe("OK")

})