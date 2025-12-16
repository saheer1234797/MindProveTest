import express from "express";
import mongoose from "mongoose";
import EmployeeRoute from "./Routers/Employee.router.js";

const app = express();

app.use(express.json());



 mongoose.connect("mongodb+srv://saheerk769:saheerk769@cluster0.g5hs36u.mongodb.net/MindProve?retryWrites=true&w=majority&appName=Cluster0")
  .then(() =>
     console.log("MongoDB  is Connected sucessfull "))
  .catch((err) =>
    console.log("data bases is not connected ",err)
);

app.use("/api", EmployeeRoute);



const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});




