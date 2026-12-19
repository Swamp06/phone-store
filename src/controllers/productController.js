import Product from "../models/Product.js";
import fileService from "../services/fileService.js";

export default new class ProductController{
    async CreateProduct(req, res) {
    try {
        // 1. Деструктуризация: извлекаем данные из тела запроса (req.body)
        const {
            brand, model, title,
            description, price, quantity,
            storage, color, screen,
            camera, battery, os, cpu, ram , category
        } = req.body;


        if (!category) {
            return res.status(400).json({message: "Укажите айди категории"})
        }


        // 2. Инициализируем пустой массив для путей к картинкам
        const imagesPath = [];

        // 3. Проверка наличия файлов в запросе
        // req.files обычно добавляется промежуточным ПО (middleware), например, multer или express-fileupload
        if (req.files && req.files.images) {
            
            // 4. Нормализация данных: 
            // Если загружен один файл, он может быть объектом, если несколько — массивом.
            // Приводим всё к виду массива, чтобы удобно перебирать.
            const files = Array.isArray(req.files.images) ? req.files.images : [req.files.images];

            // 5. Цикл по каждому файлу
            for (const file of files) {
                // 6. Сохранение файла через сервис
                // fileService.saveFile(file) — это твоя кастомная логика сохранения (на диск или в облако)
                let checkFile = await fileService.saveFile(file);
                
                // 7. Добавляем полученный путь/ссылку в массив
                imagesPath.push(checkFile);
            }
        }

        // 8. Создание записи в базе данных
        const newProduct = await Product.create({
            brand, model, title,
            description, price, quantity,
            storage, color,
            // Характеристики собираем в отдельный объект specs
            specs: { screen, camera, battery, os, cpu, ram },
            // Сохраняем массив путей к картинкам
            images: imagesPath,
            category
        });

        // 9. Отправляем успешный ответ с созданным товаром
        res.status(200).json(newProduct);

    } catch (err) {
        // 10. Обработка ошибок
        console.log("Ошибка при добавлении товара: " + err);
        // ВАЖНО: Здесь не хватает отправки ответа клиенту (res.status...), 
        // иначе фронтенд будет "висеть" в ожидании ответа при ошибке.
    }
}

    async GetProducts(req , res){
        try {
            const products = await Product.find()
            res.status(200).json(products)
        } catch (err) {
            console.log("Ошибка при получении товаров: " + err);
            
        }
    }
    
    async GetProduct(req , res){
        try {
            const {id} = req.params
            const product = await Product.findById(id)
            res.status(200).json(product)
        } catch (err) {
            console.log("Ошибка при получении товара: " + err);
        }
    }

    async DeleteProduct(req,res){
        try {
            const {id} = req.params
            const product = await Product.findByIdAndDelete(id)
            res.status(200).json(product)
        } catch (err) {
            console.log("Ошибка при удалении товара: " + err);
        }
    }

    
    async UpdateProduct(req,res){
        try {
            const {id} = req.params
            const{brand , model , title , 
                description , price , quantity , 
                storage , color , screen , 
                camera , battery , os , cpu , ram} = req.body
            
            
            const product = await Product.findByIdAndUpdate(id , {brand , model , title , 
                description , price , quantity , 
                storage , color , screen , 
                camera , battery , os , cpu , ram})

            if (product) {
                res.json(product)
            }
            res.send("Такой продукт не найден")
        } catch (err) {
            console.log("Ошибка при обновлении товара: " + err);
        }
    }
}
