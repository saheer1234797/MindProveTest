import { getEmployee } from "../Controllers/Employee.controller.js";
import { deleteEmployee } from "../Controllers/Employee.controller.js";
import {deletedEmployees} from "../Controllers/Employee.controller.js"

import express from "express";

const route=express.Router();

route.get("/employees",getEmployee);
route.delete("/employees/:id",deleteEmployee);
route.get("employees/deleted",deletedEmployees);

export default route;