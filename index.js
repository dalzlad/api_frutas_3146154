import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json())//Permite recibir objetos JSON

// Conexión a MongoDB Atlas
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("Conectado a MongoDB Atlas"))
  .catch(err => console.error("Error conectando a MongoDB:", err));

const frutaSchema = new mongoose.Schema({
  "nombre" : {type: String, required: true},
  "precio" : {type: Number, required: true},
  "estado" : {type: Boolean, required: true}
});

const Fruta = mongoose.model("Fruta", frutaSchema)

//Métodos http
//Consultar todos los documentos
app.get("/frutas/", async(req, res) => {
  const frutas = await Fruta.find();
  res.json(frutas);
});

app.get("/frutas/:id", async(req, res) => {
  const fruta = await Fruta.findById(req.params.id);
  res.json(fruta);
});

//Método para insertar
app.post("/frutas/", async(req, res) => {
  const nuevaFruta = new Fruta(req.body);
  await nuevaFruta.save();
  res.status(201).json(nuevaFruta);
});

//Actualizar datos
app.put("/frutas/:id", async(req, res) => {
  const frutaModificada = await Fruta.findByIdAndUpdate(req.params.id, req.body, {new: true})
  res.status(202).json(frutaModificada);
});

//Eliminar un documento.
app.delete("/frutas/:id", async(req, res) => {
  await Fruta.findByIdAndDelete(req.params.id);
  res.status(204).end();
})

app.listen(process.env.PORT, () => {
    console.log(`Servidor en ejecución http://localhost:${process.env.PORT}`)
})