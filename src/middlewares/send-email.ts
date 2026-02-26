export default (config, { strapi }) => {
  return async (ctx, next) => {
    await next(); // call controller first

    // Check route and method
    if (ctx.request.url.startsWith('/api/todos') && ctx.request.method === 'POST') {
      const result = ctx.body; // controller already created the todo
      if (!result) return;
        const todo = await strapi.entityService.findOne(
            'api::todo.todo',
            result.id,
            { populate: { users_permissions_user: true } }
        ) as any;
      const userMail = todo.users_permissions_user?.email;
      if (!userMail) return;

      try {
        const user = await strapi.entityService.findOne(
          'plugin::users-permissions.user',
          todo.users_permissions_user?.documentId
        );
        if (!user?.email) return;

        await strapi.plugin('email').service('email').send({
          to: user.email,
          subject: 'Todo Created',
          text: `Your todo "${result.title}" was created successfully.`,
        });

        strapi.log.info(`Email sent to ${user.email}`);
      } catch (err) {
        strapi.log.error('Error sending Todo email:', err);
      }
    }
  };
};