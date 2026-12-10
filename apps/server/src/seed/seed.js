import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

import { usersData }    from "./data/user.js";
import { productsData } from "./data/product.js";
import { passportsData } from "./data/passport.js";

import Product  from '../models/product.model.js';
import Passport from '../models/passport.model.js';
import User     from '../models/user.model.js';
import logger   from '../config/logger.js';

// Champ du modèle Product qui porte le code produit utilisé dans les
// passeports (« BAT-NMC-82-0001 »). Une seule ligne à ajuster si ton
// modèle le nomme autrement.
const PRODUCT_CODE_FIELD = 'reference';

const BCRYPT_ROUNDS = 12;

// ───────────────────────────────────────────────────────────────────────────
// Résolution des références
// Les fichiers de données portent des codes lisibles, pas des ObjectId.
// On échoue vite, en nommant la référence fautive.
// ───────────────────────────────────────────────────────────────────────────

const normalize = (value) => String(value).trim().toLowerCase();

const indexBy = (documents, field) =>
    new Map(documents.map((doc) => [normalize(doc[field]), doc._id]));

const resolve = (index, key, label) => {
    const id = index.get(normalize(key));
    if (!id) {
        logger.error(`Référence introuvable — ${label} « ${key} »`);
        throw new Error(`Peuplement interrompu : ${label} « ${key} » absent des données`);
    }
    return id;
};

const linkPassports = (productIds, userIds) =>
    passportsData.map(({ productId, lifecycleEvents = [], ...passport }) => ({
        ...passport,
        productId: resolve(productIds, productId, 'produit'),
        lifecycleEvents: lifecycleEvents.map(({ performedBy, ...event }) => ({
            ...event,
            performedBy: resolve(userIds, performedBy, 'utilisateur'),
        })),
    }));

// ───────────────────────────────────────────────────────────────────────────

const seed = async () => {

    // Garde-fou production
    if (process.env.NODE_ENV === "production") {
        throw new Error("Peuplement interdit en production");
    }

    if (!process.env.SEED_PASSWORD) {
        throw new Error("SEED_PASSWORD absent de l'environnement");
    }

    const dbName = process.env.DB_NAME || "dpp_battery";
    await mongoose.connect(process.env.URI_DB, { dbName });
    logger.info(`Connexion établie — base « ${dbName} »`);

    // Les index uniques doivent exister AVANT les insertions, sinon la
    // première exécution sur une base vierge accepte les doublons.
    await Promise.all([Product.init(), Passport.init(), User.init()]);

    logger.warn(`Vidage des collections de la base « ${dbName} »`);
    await Promise.all([
        Product.deleteMany({}),
        Passport.deleteMany({}),
        User.deleteMany({}),
    ]);

    // Produits
    const products = await Product.insertMany(productsData);
    const productIds = indexBy(products, PRODUCT_CODE_FIELD);
    logger.info(`${products.length} produit(s) insérés`);

    // Utilisateurs — avant les passeports : les interventions référencent
    // l'auteur de l'intervention.
    const passwordHash = await bcrypt.hash(process.env.SEED_PASSWORD, BCRYPT_ROUNDS);
    const users = await User.insertMany(
        usersData.map((entry) => ({ ...entry, passwordHash }))
    );
    const userIds = indexBy(users, 'email');
    logger.info(`${users.length} utilisateur(s) insérés`);

    // Passeports
    const passports = await Passport.insertMany(linkPassports(productIds, userIds));
    const events = passports.reduce((total, p) => total + p.lifecycleEvents.length, 0);
    logger.info(`${passports.length} passeport(s) insérés, ${events} intervention(s)`);
};

try {
    await seed();
    logger.info("Peuplement réussi");
} catch (err) {
    logger.error(err.stack);
    process.exitCode = 1;
} finally {
    await mongoose.disconnect();
}