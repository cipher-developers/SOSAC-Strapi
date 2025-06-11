export default ({ env }) => ({
  "users-permissions": {
    enabled: true,
    config: {
      jwt: { expiresIn: "7d" },
    },
  },
});
