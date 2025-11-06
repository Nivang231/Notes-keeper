const express = require('express');
const fs = require('fs');
const app = express();

// app.set('view engine', 'ejs');
// app.set('views', './src/views');

app.use(express.json());
app.use(express.static('./assets'));

// app.get('/', function(req,res){
//     res.render('index')
// })

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/assets/index.html');
});



app.get('/notes', function(req,res){
    const notes = JSON.parse(fs.readFileSync('notes.json', 'utf8'));
    res.json(notes);
});

app.post('/notes',function(req,res){
    const notes = JSON.parse(fs.readFileSync('notes.json', 'utf8'));
    notes.push(req.body.text);
    fs.writeFileSync('notes.json', JSON.stringify(notes, null, 2));
    res.json({message:'Note added!'});
});

app.delete('/notes/:index', function(req,res){
    const notes = JSON.parse(fs.readFileSync('notes.json', 'utf8'));
    notes.splice(req.params.index,1);
    fs.writeFileSync('notes.json', JSON.stringify(notes,null,2));
    res.json({message:'Note Deleted!'})
});

app.listen(3000, function(){
    console.log('Server running at http://localhost:3000')
});