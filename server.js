const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let books = [
    { id:1 , name: 'Karna on Trial', author:'Govinda Das', year: 2016 },
    { id:2 , name: 'I am Malala', author:'Malala Yousafzai & Christina Lamb', year: 2013}
]

app.get('/books',(req,res) => {
    res.json(books);
})

app.post('/books',(req,res) => {
    const { name , author , year} = req.body;
    if(!name|| !author || !year) {
        return res.status(400).json({error: "Enter name , author and year"});
    }

    const newBook = {id: books.length + 1 , name , author , year};
    books.push(newBook);
    res.status(201).json(newBook);
});

app.put('/books/:id',(req,res) => {
    const bookId = parseInt(req.params.id);
    const book = books.find(b => b.id === bookId);

    if(!book) {
        return res.status(404).json({error:'Book not found'});
    }

    const {name , author ,year} = req.body;
    if(name) book.name = name;
    if(author) book.author = author;
    if(year) book.year = year;

    res.json(book);
});

app.delete('/books/:id', (req,res) => {
    const bookId = parseInt(req.params.id);
    const index = books.findIndex(b => b.id === bookId);

    if(index === -1){
        return res.status(404).json({error: 'Book not found'});
    }

    books.splice(index,1);
    res.json({message:'Book deleted successfully'});
});

app.listen(3000, () => {
    console.log(`server running on PORT : ${PORT}`);
})