const sqlite3 = require('sqlite3')
const { open } = require('sqlite')


const criarBanco = async () => {

    const db = await open({
        filename: './database.db',
        driver: sqlite3.Database
    })


    //Criando a tabela de doações

    await db.exec(`
        CREATE TABLE IF NOT EXISTS doacoes(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            prioridade_de_doacoes TEXT,          --alta,média,baixa
            tipo_doacoes TEXT,                   --donativos fisicos
            doadores TEXT,                       --nomes dos doadores
            doacoes_pet d TEXT,                  --tipos de doacoes    
            pontos_de_coleta TEXT,               --localizacao (escola,igreja...)
            data_registro TEXT,                  --data em formato (ex 12/01  12.01 )
            doacoes_financeiras_online TEXT,            --pix, plataformas, fundos de emergencias
            status_resolucao TEXT DEFAULT ('Pendentes')
    )
  `);

    console.log(
        "Banco de dados confugurado: A tabela de doações está pronta!",
    );




await db.exec(`
    INSERT INTO doacoes(prioridade_de_doacoes,tipo_doacoes,doadores,doacoes_pet,pontos_de_coleta,data_registro,doacoes_financeiras) VALUES
    ("Alta","não perecivel","empresa Aguas Claras","ração pet","mercado casa nova","17/04","Pix online",)

    `);




const todasAsDoacoes = await db.all("SELECT * FROM doacoes")
console.table(todasAsDoacoes)




;}

criarBanco();
