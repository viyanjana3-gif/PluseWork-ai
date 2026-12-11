// import mongoose from "mongoose";
// import request from "supertest";
// import app from "../app.js";
// import connectDB from "../config/db.js";
// import dotenv from 'dotenv'
// dotenv.config()

// //create an agent to maintain login cookies
// const agent = request.agent(app);
// let studentId;
// //unique email for every test run
// const testStudent = {
//     name: "Test Student",
//     email: "test@gmail.com",
//     department: "Computer Science",
//     age: 22,
//     password: "test123456",
//     imageUrl: "imageUrl",
//     imagePublicId: "imagePublicId"
// }

// beforeAll(async () => {
//     await connectDB();
//     const login = await agent
//         .post("/api/students/login")
//         .set("Content-Type", "application/json; charset=utf-8")
//         .send({
//             email: process.env.TEST_EMAIL,
//             password: process.env.TEST_PASSWORD
//         });
//         console.log("Login Status:",login.status);
//         console.log("Login response:",login.body);
//         expect(login.status).toBe(200);
// },50000);

// afterAll(async()=>{
//     await mongoose.disconnect();
// },10000);

// describe("Student CRUD Testing",()=>{
//     test("POST-Add student",async()=>{
//         const response = await agent.post("/api/students").send(testStudent);
        
//         console.log("Add Student Status:", response.status);
//         console.log("Add Student Response:", response.body);


//         expect(response.status).toBe(201);
//         expect(response.body.message).toBe("Student created successfully");
//         studentId=response.body.student._id;
//     })
// })

// // //runs before all tests
// // beforeAll(async () => {
// //     await connectDB();
// // }, 15000);
// //  //runs after all tests
// //  afterAll(async () => {
// //     await mongoose.disconnect();
// //  });
// // describe("Student API testing", () => {
// //     //Test 1: Public API
// //     test("GET /api/student should return success",async () => {
// //         const response = await request(app).get("/api/student");

// //         expect(response.status).toBe(200);
// //         expect(response.body.message).toBe("Hello, Students!");
// //     });

// //     // //test2 : api route for students
// //     // test("GET /api/students should return 401",async() => {
// //     //     const response = await request(app)
// //     //         .get("/api/students");
// //     //     expect(response.status).toBe(401);
// //     // });
// // });

import request from "supertest";
import app from "../app.js";
import {
    connectTestDB,
    clearTestDB,
    closeTestDB
} from "./setup.js";

// Agent maintains login cookies
const agent = request.agent(app);

// Connect to test database and login
beforeAll(async () => {
    await connectTestDB();

    const login = await agent
        .post("/api/students/login")
        .send({
            email: process.env.TEST_EMAIL,
            password: process.env.TEST_PASSWORD
        });

    console.log("Login Status:", login.status);
    console.log("Login Response:", login.body);

    expect(login.status).toBe(200);
}, 50000);

// Clear test data before every test
beforeEach(async () => {
    await clearTestDB();
});

// Disconnect after all tests
afterAll(async () => {
    await closeTestDB();
}, 10000);

describe("Student API Testing", () => {

    // Test 1: GET Students
    test("GET students", async () => {
        const response = await agent.get("/api/students");

        expect(response.statusCode).toBe(200);
    });

    // Test 2: POST Student
    test("POST Student", async () => {
        const newStudent = {
            name: "Viyanjana",
            email: "viyanjana@gmail.com",
            department: "CSBS",
            age: 19,
            password: "viyanjana123",
            imageUrl: "http://example.com/image.jpg",
            imagePublicId: "image123"
        };

        const response = await agent
            .post("/api/students")
            .send(newStudent);

        expect(response.statusCode).toBe(201);
        expect(response.body.message).toBe("Student created successfully");
    });

    // Test 3: PUT Student
    test("PUT Student", async () => {
        const newStudent = {
            name: "Viyanjana",
            email: "viyanjana@gmail.com",
            department: "CSBS",
            age: 19,
            password: "viyanjana123",
            imageUrl: "http://example.com/image.jpg",
            imagePublicId: "image123"
        };

        // Create student
        const createResponse = await agent
            .post("/api/students")
            .send(newStudent);

        expect(createResponse.statusCode).toBe(201);

        const studentId = createResponse.body.student._id;

        const updatedStudent = {
            name: "Shailu",
            email: "shailu@gmail.com",
            department: "CSBS",
            age: 18,
            password: "shailu123",
            imageUrl: "http://example.com/image.jpg",
            imagePublicId: "image123"
        };

        // Update student
        const response = await agent
            .put(`/api/students/${studentId}`)
            .send(updatedStudent);

        expect(response.statusCode).toBe(200);
    });

    // Test 4: DELETE Student
    test("DELETE Student", async () => {
        const newStudent = {
            name: "Viyanjana",
            email: "viyanjana@gmail.com",
            department: "CSBS",
            age: 19,
            password: "viyanjana123",
            imageUrl: "http://example.com/image.jpg",
            imagePublicId: "image123"
        };

        // Create student
        const createResponse = await agent
            .post("/api/students")
            .send(newStudent);

        expect(createResponse.statusCode).toBe(201);

        const studentId = createResponse.body.student._id;

        // Delete student
        const response = await agent
            .delete(`/api/students/${studentId}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe("Student deleted successfully");
    });

});
