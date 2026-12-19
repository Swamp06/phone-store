import Category from "../models/Category.js"

export default new class CategorySchema{
    async createCategories(req,res){
        try {
            const {name , description} = req.body

            if (!name) {
                res.status(400).json({message:"Название категории обязательно"})
            }
            const twin = await Category.findOne({name})

            if (twin) {
                res.status(400).json({message:"Такое название уже существует"})
            }

            const category = await Category.create({name , description})
            res.status(201).json(category)
        } catch (error) {
            res.status(500).json({message: "Ошибка при добавлении категории" + error})
        }
    }


    async getAllCategories(req,res){
        try {
            const category = await Category.find()
            res.status(200).json(category)
        } catch (error) {
            res.status(500).json({message: "Ошибка при получении категорий" + error})

        }
    }
}