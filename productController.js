const { promises } = require('dns');
const generateSlug = require('../helpers/slugGenerator');

const categoryModel = require('../models/categoryModel');
const productModel = require('../models/productModel');
const cloudinary = require('cloudinary').v2
const fs = require('fs')

   // Configuration
    cloudinary.config({ 
        cloud_name: 'dbkxffshw', 
        api_key: '312186853178578', 
        api_secret: 'Y-HrGbAiLFDpKjIMnW7y0DXewcE' // Click 'View API Keys' above to copy your API secret
    });


// ===================================create product category

const add_category = async (req,res)=>{

    try{
        const {categoryName} =  req.body
        const existCategory = await categoryModel.findOne({categoryName})
        if(existCategory) return res.status(400).send('category already exists')

     const categoryImage = await cloudinary.uploader
       .upload(
          req.file.path, {
               public_id: Date.now(),
           }
       )
       .catch((error) => {
           console.log(error);
       });

  
  
     

    await new categoryModel({
        categoryName,
        categoryImage:categoryImage.url,
        
    }).save()

    res.send('catehory uploaded')
}

catch(err){
    res.send(err)
}


    }
   
// =============================create product category==========================

// ========================upload single product start=============================
const upload_product = async (req, res)=>{

    // const {varient} = req.body

    
    // await new productModel({varient}).save()

    try{
        const {productTitle,productTag,productDescription,price,discountPercent,productCategory,stock,variant} = req.body
        // ==================discount price=====================
        const discountPrice = price - price*discountPercent/100
        // ==========slug generator============================
        const slug = generateSlug(productTitle)
        // ==============uploading thumbnail image 
        const thumbnailImage = await cloudinary.uploader.upload(req.files.mainImage[0].path, {public_id:Date.now(),folder:'thumbnails'})
        fs.unlink(req.files.mainImage[0].path, (err)=>{console.log(err)})
        // ==================subImage==================
        const subImage =await Promise.all(
          req.files.subImage.map(async(item)=>{
        const cloudinaryItem =  await cloudinary.uploader.upload(item.path, {public_id:Date.now(),folder:'subImage'})
       
         fs.unlink(item.path,(err)=>{
            console.log(err)
        })
        return cloudinaryItem.url
       
        })  
        
        ) 
        // const subImage = subImageLink.map((item)=>{item.url})
        await new productModel({
            productTitle,
            productTag,
            productDescription,
            price,
            discountPercent,
            productCategory,
            stock,
            discountPrice,
            slug,
            thumbnailImage:thumbnailImage.url,
            subImage


        }).save()
        res.send('Product upload successful')

    }catch(err){
        console.log(err)
    }
  

}


     // ==============uploading thumbnail image 
        const thumbnailImage = await cloudinary.uploader.upload(req.files.mainImage[0].path, {public_id:Date.now(),folder:'thumbnails'})
        fs.unlink(req.files.mainImage[0].path, (err)=>{console.log(err)})
        // ==================subImage==================
        if(req.files.subImage){
        var subImage =await Promise.all(
          req.files.subImage.map(async(item)=>{
        const cloudinaryItem =  await cloudinary.uploader.upload(item.path, {public_id:Date.now(),folder:'subImage'})
        // console.log(cloudinaryItem.url)
         fs.unlink(item.path,(err)=>{
            console.log(err)
        })
        return cloudinaryItem.url
       
        })  
        
        ) }



    // ===============upload product==================
    if(productTitle) existProduct.productTitle = productTitle


    if(productTitle) existProduct.slug = generateSlug(productTitle)

    if(productTag) existProduct.productTag = productTag

    if(productDescription) existProduct.productDescription = productDescription

    if(price) existProduct.price = price

    if(discountPercent) existProduct.discountPercent = discountPercent

     if(discountPrice) existProduct.discountPrice = price - price*discountPercent/100

    if(productCategory) existProduct.productCategory = productCategory

    if(stock) existProduct.stock = stock

    if(variant) existProduct.variant = JSON.parse(variant)

    if(thumbnailImage) existProduct.thumbnailImage = thumbnailImage.url

    if(subImage) existProduct.subImage= subImage.url

   await existProduct.save()







module.exports = {add_category, upload_product}