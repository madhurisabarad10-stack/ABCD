
import express from "express";

import notesRouter from "./router/notesRouters.js"

const app = express();
app.use("/api/notes", notesRouter);

app.listen(5001,() => {
    console.log("Server started on port: 5001");
});

/*
Using app.listen to listen to a port 
 In this case it is 5001, as passed as the first
  argument
The second argument is a arrow-function or a function
call
Example instead of writing a function like this:

     function serverPrint(){
        console.log("Server started on port: 5001");
        }
        And calling it inside the app.listen(5001, serverPrint());
        we use the arrow-funtion
        */