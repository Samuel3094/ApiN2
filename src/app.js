import {openDb} from './configDb.js';
import {createTable} from './controller/jogador.js'
import express from 'express';


const app = express();
//instancia o expresse para receber bodys json
app.use(express.json());

//instancia o sqlite


app.get('/', function(req, res){
    res.send("olá mundo");
});

app.post('/jogador', function(req, res){
    //define o recebimento de bodys no post
    insert(req.body);
    res.json({

        "StatusCode" : 200

    })
});


//define a porta da api e mensagem de log de inicio 
//node src/app.js
app.listen(3000, () => console.log("Api rodando"));

