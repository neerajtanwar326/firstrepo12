import {test,expect} from "@playwright/test"

test("test1",()=>{

    console.log("add employee");
})

test("test2",()=>{
    console.log("edit empolyee");
    
})

test("test3",()=>{
    console.log("delete employee");
    
});

test.beforeAll(()=>{
    console.log("database connectivity -->before all");
});

test.afterAll(()=>{
    console.log("closing databse connectivity -->afterAll");
    });

test.beforeEach(()=>{
    console.log("navigate and login --->beforEeach ");
})    

test.afterEach(()=>{
    console.log("closing the browser and logout  --->beforeAll" );
})