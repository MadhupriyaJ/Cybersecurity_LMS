const express = require('express');
const sql = require('mssql');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// SQL Server config
const dbConfig = {
  user: 'priyaJ',                 // your SQL Server username
  password: '1234',  // your SQL Server password
  server: 'MadhupriyajWS',        // or your server name / IP
  database: 'CyberSecurity',         // your database name
  options: {
    encrypt: false,           // true for Azure SQL
    trustServerCertificate: true // allow self-signed certs
  }
};

app.get("/api/topics/:id", async (req, res) => {
  const topicId = req.params.id;
  try {
    let pool = await sql.connect(dbConfig);
    let result = await pool.request()
      .input("Id", sql.Int, topicId)
      .query("SELECT * FROM ComputerBasics WHERE Id = @Id");

    if (result.recordset.length > 0) {
      const rows = result.recordset.map(row => {
        if (row.ContentType === "table" && row.Description) {
          try {
            row.Description = JSON.parse(row.Description); // ✅ now Description is already JSON object
          } catch (err) {
            console.error("Invalid JSON in DB:", err);
          }
        }
        return row;
      });

      res.json(rows);
    } else {
      res.status(404).send("Topic not found");
    }
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching topic");
  }
});

// level filter 
app.get("/api/topics/level/:level", async (req, res) => {
  const { level } = req.params;
  try {
    let pool = await sql.connect(dbConfig);
    let result = await pool.request()
      .input("Level", sql.NVarChar, level)
      .query("SELECT * FROM ComputerBasics WHERE Level = @Level");
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching by level");
  }
});

app.get("/api/topics/level/:level/:id", async (req, res) => {
  const { level, id } = req.params;
  try {
    let pool = await sql.connect(dbConfig);
    let result = await pool.request()
      .input("Level", sql.NVarChar, level)
      .input("Id", sql.Int, id)
      .query("SELECT * FROM ComputerBasics WHERE Level=@Level AND Id=@Id");

    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching by level & id");
  }
});



// READ all
app.get("/api/topics/all", async (req, res) => {
  try {
    let pool = await sql.connect(dbConfig);
    let result = await pool.request().query("SELECT * FROM ComputerBasics");
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching records");
  }
});

// CREATE
app.post("/api/topics", async (req, res) => {
  const { Id, MainTitle, SectionTitle, Description, Question, Hint, ImagePath, ContentType, lab, SectionSubTitle,Level  } = req.body;

  try {
    let pool = await sql.connect(dbConfig);
    await pool.request()
      .input("Id", sql.Int, Id)
      .input("MainTitle", sql.NVarChar, MainTitle)
      .input("SectionTitle", sql.NVarChar, SectionTitle)
      .input("Description", sql.NVarChar, Description)
      .input("Question", sql.NVarChar, Question)
      .input("Hint", sql.NVarChar, Hint)
      .input("ImagePath", sql.NVarChar, ImagePath)
      .input("ContentType", sql.NVarChar, ContentType)
      .input("lab", sql.NVarChar, lab)
      .input("SectionSubTitle", sql.NVarChar, SectionSubTitle)
       .input("Level", sql.NVarChar, Level)  // ✅ added Level
      .query(`INSERT INTO ComputerBasics 
        (Id, MainTitle, SectionTitle, Description, Question, Hint, ImagePath, ContentType, lab, SectionSubTitle,Level) 
        VALUES (@Id, @MainTitle, @SectionTitle, @Description, @Question, @Hint, @ImagePath, @ContentType, @lab, @SectionSubTitle, @Level)`);

    res.status(201).send("Topic inserted");
  } catch (err) {
    console.error(err);
    res.status(500).send("Insert failed");
  }
});


// UPDATE
app.put("/api/topics/:id", async (req, res) => {
  const { id } = req.params;
  const { MainTitle, SectionTitle, Description, Question, Hint, ImagePath, ContentType, lab, SectionSubTitle, Level } = req.body;

  try {
    let pool = await sql.connect(dbConfig);
    await pool.request()
      .input("Id", sql.Int, id)
      .input("MainTitle", sql.NVarChar, MainTitle)
      .input("SectionTitle", sql.NVarChar, SectionTitle)
      .input("Description", sql.NVarChar, Description)
      .input("Question", sql.NVarChar, Question)
      .input("Hint", sql.NVarChar, Hint)
      .input("ImagePath", sql.NVarChar, ImagePath)
      .input("ContentType", sql.NVarChar, ContentType)
      .input("lab", sql.NVarChar, lab)
      .input("SectionSubTitle", sql.NVarChar, SectionSubTitle)
      .input("Level", sql.NVarChar, Level) // ✅ added Level
      .query(`UPDATE ComputerBasics SET 
        MainTitle=@MainTitle, SectionTitle=@SectionTitle, Description=@Description, 
        Question=@Question, Hint=@Hint, ImagePath=@ImagePath, ContentType=@ContentType, 
        lab=@lab, SectionSubTitle=@SectionSubTitle , Level=@Level
        WHERE Id=@Id`);

    res.send("Topic updated");
  } catch (err) {
    console.error(err);
    res.status(500).send("Update failed");
  }
});

// DELETE
app.delete("/api/topics/:id", async (req, res) => {
  const { id } = req.params;

  try {
    let pool = await sql.connect(dbConfig);
    await pool.request()
      .input("Id", sql.Int, id)
      .query("DELETE FROM ComputerBasics WHERE Id=@Id");

    res.send("Topic deleted");
  } catch (err) {
    console.error(err);
    res.status(500).send("Delete failed");
  }
});


app.listen(5000, () => {
  console.log('Server running on port 5000');
});




// const express = require('express');
// const { MongoClient } = require('mongodb'); // Official MongoDB driver for Node.js. It allows you to connect to your MongoDB database and perform CRUD operations.
// const bodyParser = require('body-parser'); //Middleware that helps parse JSON (or other data) sent in the HTTP request body(req.body)
// const cors = require('cors');

// const app = express();
// app.use(cors());
// app.use(bodyParser.json());

// // MongoDB config
// const mongoUrl = 'mongodb://localhost:27017'; // replace with your MongoDB URI
// const dbName = 'Learning_app'; // your database name

// let db;

// // Connect to MongoDB
// MongoClient.connect(mongoUrl, { useUnifiedTopology: true })
//   .then(client => {
//     console.log("Connected to MongoDB");
//     db = client.db(dbName);
//   })
//   .catch(err => console.error(err));

// // GET /api/topics
// app.get("/api/topics", async (req, res) => {
//   try {
//     const topics = await db.collection("ComputerTopics").find().toArray();
//     res.json(topics);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Error fetching topics");
//   }
// });

// // Start server
// app.listen(5000, () => {
//   console.log('Server running on port 5000');
// });
