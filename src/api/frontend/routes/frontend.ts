module.exports = {
  routes: [
    {
      method: "GET",
      path: "/hello",
      handler: "frontend.hello",
      config: {
        auth: false, // Allows public access to this route
      },
    },
  ],
};