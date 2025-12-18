import mongoose from "mongoose";

/**
 * Configuration et connexion à la base de données
 * avec gestion d'erreurs
 */
export async function connectDB() {
try {
    // Connexion à la base de données
    const conn = await mongoose.connect(process.env.MONGODB_URI)

    console.log("Youpi je suis bien connecté")

    return conn
    } catch (error) {
    console.error("Erreur de connexion à mongoDB :")
    process.error(error.message)
    
    proceed.exit(1)// Quitter le processus en cas d'erreur
    }

}