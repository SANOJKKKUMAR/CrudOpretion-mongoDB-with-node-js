const e = require('express');
const express = require('express');
const app = express();
const port = 3000;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const mongoose = require('mongoose');

const userSchama = new mongoose.Schema({
  firstName :{
    type: String,
    required: true
  },
  LastName:{
    type: String,
  }
,
email :{
    type: String,
    required: true,
    unique: true
},
jobTitle :{ 
    type : String,
}
,
gender :{
    type : String
},



},
{timestamps : true});


const user  = mongoose.model('user', userSchama);
mongoose.connect('mongodb://127.0.0.1:27017/userDB')
.then(() => console.log('DB connected'))
.catch((err) => console.log(err));

app.get('/', (req, res) => {
  res.send('Hello World!')
});
app.post('/addUser', async (req, res) => {
    let body  = req.body;
    if(!body.firstName || !body.email){
        return res.status(400).json({msg : 'firstName and email are required'});
    }
    const result = await user.create({
        firstName : body.firstName,
        LastName : body.LastName,
        email : body.email,
        jobTitle : body.jobTitle,
        gender : body.gender
});
console.log(result);
res.send('user added');
});


app.get('/getUsers', async (req, res) => {
    const users = await user.find();
    let r = users.map((item) =>` <ul>${item.firstName} - ${item.email}`).join('\n </ul>'  );
    res.json(r);
});

app.get('/User/:id', async (req, res) => {

  let userData = await user.findById(req.params.id);
  if(!user){
    return res.status(404).json({msg : 'user not found'});
  }
  console.log(userData);
  res.json('user updated'+userData);
});

app.patch('/updateUser/:id', async (req, res) => {

  await user.findByIdAndUpdate(req.params.id,{LastName : "changed"});
  res.json('user updated');
  console.log('user updated');
});
 app.delete('/deleteUser/:id', async (req, res) => {

  await user.findByIdAndDelete(req.params.id);
  res.json('user deleted');
  console.log('user deleted');
 });
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
});