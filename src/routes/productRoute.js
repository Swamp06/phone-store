import { Router } from "express";
import ProductController from "../controllers/productController.js";
import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";

const productRouter = Router()

productRouter.get("/getproducts" , ProductController.GetProducts)
productRouter.get("/getproduct/:id" , ProductController.GetProduct)



//Для админа
productRouter.delete("/deleteproduct/:id" , auth.authUser , admin.checkAdmin , ProductController.DeleteProduct)
productRouter.patch("/updateproduct/:id" , auth.authUser , admin.checkAdmin , ProductController.UpdateProduct)
productRouter.post("/addproduct" , auth.authUser , admin.checkAdmin , ProductController.CreateProduct)


export default productRouter