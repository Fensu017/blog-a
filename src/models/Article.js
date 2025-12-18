 import mongoose, { Types } from "mongoose";

/**
 * Schéma Mongoose pour les articles du blog
 * 
 * Ici, je définis à quoi doit ressembler mon document en base de données
 */
const articleSchema = new mongoose.Schema({
    titre: {
        type: String,
        trim: true,
        required: [true, "Le titre est obligatoire" ],
        minlength: [3, "Le titre doit contenir au moins 3 caractères"],
        maxlength: [200, "Le titre doit contenir moins de 200 caractères"]
    },
    contenu: {
        type: String,
        required: [true, "Le contenu est obligatoire"],
        minlength: [10, "Le contenu doit être un minimum grand"],
    },
    auteur: {
        type: String,
        required: [true, "L'auteur est obligatoire"],
        trim: true,
        minlength: [5, "Le nom de l'auteur doit contenir au moins 10 caractères"],
        maxlength: [100, "Le nom de l'auteur doit contenir moins de 100 caractères"]
    },
    publie: {
        type: Boolean,
        default: false
    },
    categorie: {
        type: String,
        enum: {
            values: ['Technologies', 'Lifestyle', 'Voyage', 'Cuisine', 'Autre'],
            message: '{VALUE} n\'est pas une catégorie valide'
        }
    },
    vues: {
        type: Number,
        default: 0,
        min: [0, "Le nombre de vues ne peut pas être négatif"]
    }
},
{
    // Ajout automatique des champs createdAt et updatedAt
    timestamps: true,

    toJSON: {
        virtuals: true,
    }
}
)

articleSchema.methods.publier = function() {
    this.publie = true
    return this.save()
}

articleSchema.methods.depublier = function() {
    this.publie = false
    return this.save()
}

articleSchema.methods.incrementerVues = function() {
    this.vues += 1
    return this.save()
}

articleSchema.statics.findByCategorie = function(categorie) {
    return this.find({ catergorie: categorie })
}

articleSchema.statics.findPublies = function() {
    return this.find({ publie: true })
}

articleSchema.virtual('resume').get(function() {
    return this.contenu.substring(0, 100) + '...'
})

export const Article = mongoose.model('Article', articleSchema)