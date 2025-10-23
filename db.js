const { default: mongoose } = require('mongoose')
const dbConnection = ()=>{
    mongoose.connect('mongodb+srv://exam:exam@cluster0.sk9llp0.mongodb.net/exam?retryWrites=true&w=majority&appName=Cluster0')
    .then(()=>console.log('db connected'))
    .catch(err=>console.log(err))
   
}
module.exports = dbConnection