import mongoose from 'mongoose';
const { Schema } = mongoose;




const categorySchema = new Schema({
  title: {
    type:String,
  }, 
    status: Boolean,
    description : String
 
});




const Category = mongoose.model('Category', categorySchema);


export default Category