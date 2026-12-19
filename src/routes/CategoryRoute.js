import categoryController from "../controllers/categoryController.js";
import { Router } from "express";

const categoryRouter = Router()


categoryRouter.get("/getcategories" , categoryController.getAllCategories)
categoryRouter.post("/addcategory" , categoryController.createCategories)

export default categoryRouter