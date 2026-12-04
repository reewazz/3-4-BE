import mongoose from 'mongoose';
const { Schema } = mongoose;

const blogSchema = new Schema({
  title: {
    type:String,
  }, 
  image : String,
  author: String,
  body: String,
  category : {
    type: mongoose.Schema.Types.ObjectId,
    ref : "Category"
  },
status: Boolean,
likes: Number
 
}, {timestamps:true} );

const Blog = mongoose.model('Blog', blogSchema);
export default Blog