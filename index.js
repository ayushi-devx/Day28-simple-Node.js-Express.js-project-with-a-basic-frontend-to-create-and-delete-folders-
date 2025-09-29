const express=require('express');
const app=express();
app.use(express.json());
const path=require('path');

const cors=require('cors');
app.use(cors());

const fs=require('fs');

app.get('/',(req,res)=>{
    res.send('create and delete  folder');
})
app.post('/create',(req,res)=>{
    console.log('create',req.body);
    const mypath=path.join(__dirname,req.body.data);
    console.log("data",mypath);
    if(!fs.existsSync(mypath)){
        fs.mkdirSync(mypath);
        res.send({result: ' directory has been created'});
    }
    else{
        res.send({result: 'directory already exist'});
    }
})

app.post('/delete',(req,res)=>{
const mypath=path.join(__dirname,req.body.data);
console.log('delete',mypath);
if(fs.existsSync(mypath)){
    fs.rmdirSync(mypath);
    res.send({result: 'directory has been deleted'});
}
else{
    res.send({result: 'directory not found'});
}
})
app.listen(2000);

