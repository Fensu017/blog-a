import { Article } from "../models/Article.js";

async function createArticle(req, res) {
    // Logique pour créer un article

    try {
        // Récuperer les données du corps de la requête
        const { titre, contenu, auteur, categorie } = req.body;

        // A partir de ces données, créer un nouvel article à enregistrer
        const nouvelArticle = new Article({
            titre,
            contenu,
            auteur,
            categorie
        })

        // Sauvegarder l'article en base de données
        const articleEnregistre = await nouvelArticle.save()

        // Retourner une réponse au client
        res.json({
            message: "Article créé avec succès",
            article: articleEnregistre
        })
    } catch (error) {
        if (error.name === 'ValidationError') {
            // Récupérer les messages d'erreur de validation
            // Object.values(error.errors).map permet d'obtenir un tableau des messages d'erreur
            // map permet d'utiliser une fonction sur chaque élément du tableau
            const messages = Object.values(error.errors).map(err => err.message);

            // Içi, is return sert à sortir de la fonction après avoir envoyé la réponse
            return res.status(400).json({
                message: "Erreur de validation des données",
                messages: messages,
            });
        }
        console.error("Erreur lors de la création de l'article :", error);
        res.json({
            message: "Erreur serveur lors de la création de l'article", error: error.message
        });
    }
}

/**
 * READ ALL - Récupérer tous les articles
 */const getAllArticles = async (req, res) => {
    try {
        const articles = await Article.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: articles.length,
            data: articles
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la récupération',
            error: error.message
        });
    }
};


/**
 * READ ONE - Récupérer un article par ID
 */const getArticleById = async (req, res) => {
    try {
        const { id } = req.params;
        const article = await Article.findById(id);

        if (!article) {
            return res.status(404).json({
                success: false,
                message: 'Article non trouvé'
            });
        }

        await article.incrementerVues();

        res.status(200).json({
            success: true,
            data: article
        });
    } catch (error) {
        if (error.kind === 'ObjectId') {
            return res.status(400).json({
                success: false,
                message: 'ID invalide'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Erreur serveur',
            error: error.message
        });
    }
};

/**
 * UPDATE - Mettre à jour un article
 */const updateArticle = async (req, res) => {
    try {
        const { id } = req.params;

        const article = await Article.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!article) {
            return res.status(404).json({
                success: false,
                message: 'Article non trouvé'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Article mis à jour',
            data: article
        });
    } catch (error) {
// Gestion d'erreurs...
    }
};

/**
 * DELETE - Supprimer un article
 */const deleteArticle = async (req, res) => {
    try {
        const { id } = req.params;
        const article = await Article.findByIdAndDelete(id);

        if (!article) {
            return res.status(404).json({
                success: false,
                message: 'Article non trouvé'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Article supprimé',
            data: article
        });
    } catch (error) {
// Gestion d'erreurs...
    }
};

export { createArticle, getAllArticles, getArticleById, updateArticle, deleteArticle };