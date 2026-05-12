const mongoose = require('mongoose')

const connectDb = async () => {
try{
  const conn = await mongoose.connect(process.env.MONGO_URI)
  console.log("mongose is connect success ")

}
catch(error){
console.log("mongose  connected faild", error.massage)
process.exit(1)
}
}

module.exports= connectDb
