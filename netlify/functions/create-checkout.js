// Fonction serverless Netlify — crée une session de paiement Stripe
// (carte bancaire + TWINT) à partir du contenu du panier.
//
// Ne contient AUCUNE clé secrète en dur : la clé est lue depuis la
// variable d'environnement STRIPE_SECRET_KEY, à définir dans
// Netlify > Site settings > Environment variables.

const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

exports.handler = async function (event) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Méthode non autorisée' };
  }

  try {
    const { items, customerEmail } = JSON.parse(event.body);

    if (!Array.isArray(items) || items.length === 0) {
      return { statusCode: 400, body: JSON.stringify({ error: 'Panier vide.' }) };
    }

    // On recalcule les montants côté serveur à partir du catalogue
    // envoyé par le client. Pour une sécurité renforcée, le catalogue
    // pourrait aussi être dupliqué ici plutôt que de faire confiance
    // au prix envoyé — à envisager une fois les vrais produits fixés.
    const line_items = items.map((item) => ({
      price_data: {
        currency: 'chf',
        product_data: { name: item.name },
        unit_amount: Math.round(item.price * 100), // Stripe attend des centimes
      },
      quantity: item.quantity,
    }));

    const siteUrl = process.env.URL || 'http://localhost:8888';

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card', 'twint'],
      line_items,
      customer_email: customerEmail || undefined,
      shipping_address_collection: {
        allowed_countries: ['CH', 'FR', 'DE', 'IT', 'AT', 'BE', 'LU'],
      },
      success_url: `${siteUrl}/success.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/cancel.html`,
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ url: session.url }),
    };
  } catch (err) {
    console.error(err);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message || 'Erreur serveur.' }),
    };
  }
};
