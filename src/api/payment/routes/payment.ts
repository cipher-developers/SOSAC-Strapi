module.exports = {
  routes: [
    {
      method: "POST",
      path: "/payment/checkout",
      handler: "payment.checkout",
      config: {
        auth: false,
      },
    },
  ],
};
