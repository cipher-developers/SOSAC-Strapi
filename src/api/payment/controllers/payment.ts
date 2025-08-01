// "use strict";

// module.exports = () => ({
//   async checkout(ctx) {
//     try {
//       const response = await strapi
//         .service("api::payment.payment")
//         .checkout(ctx.request.body);

//       return response;
//     } catch (err) {
//       ctx.throw(500, err);
//     }
//   },
// });

import Stripe from "stripe";

const stripe = new Stripe(
  "sk_test_51RqopuFnHZNi77LbSdWYyFC3p2i1Btsd5gjbeYLfm3IEyiGEWM3Elba97N3vEa03EIZUUGFD90jpavJErFGqvDn1005mwJt4qw"
); // Make sure it's in your .env

export default {
  async checkout(ctx) {
    const { amount } = ctx.request.body;

    if (!amount || isNaN(amount)) {
      return ctx.badRequest("Invalid amount provided");
    }

    try {
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: [
          {
            price_data: {
              currency: "usd",
              product_data: {
                name: "Custom Payment",
              },
              unit_amount: amount * 100, // Stripe needs amount in cents
            },
            quantity: 1,
          },
        ],
        mode: "payment",
        success_url: "http://localhost:5173?status=success",
        cancel_url: "http://localhost:5173?status=cancel",
      });

      ctx.send({ id: session.id });
    } catch (error) {
      ctx.throw(500, error.message);
    }
  },
};
