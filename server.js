import { setServers } from "node:dns/promises";

setServers([
    "1.1.1.1",
    "8.8.8.8"
]);




import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import serviceRoutes from "./routes/serviceRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import teamRoutes from "./routes/teamRoutes.js";
import settingsRoutes from "./routes/settingsRoutes.js";


dotenv.config();


const app = express();


const PORT = process.env.PORT || 3000;



app.use(cors());


app.use(express.json());



app.get("/", (req, res) => {

    res.json({
        message: "API Sistema Gonzalez-Marketing funcionando."
    });

});



app.use("/api/auth", authRoutes);

app.use("/api/user", userRoutes);

app.use("/api/services", serviceRoutes);

app.use("/api/projects", projectRoutes);

app.use("/api/team", teamRoutes);

app.use("/api/settings", settingsRoutes);

app.use((error, req, res, next) => {

    console.error(error);


    res.status(
        error.statusCode || 500
    )
    .json({
        error: error.message || "Erro interno do servidor"
    });

});



const startServer = async () => {

    try {

        await connectDB();


        app.listen(PORT, () => {

            console.log(
                `Servidor rodando na porta ${PORT}`
            );

        });


    } catch (error) {

        console.log(
            "Erro ao iniciar o servidor:",
            error.message
        );

    }

};



startServer();