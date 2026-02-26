export default (config, { strapi }) => {
    return async (ctx, next) => {
        try {
            const publicPaths = ['/api/auth/local', '/api/auth/register'];
            if (publicPaths.includes(ctx.request.url)) {
                return await next();
            }

            // Read Authorization header
            const authHeader = ctx.request.header.authorization;
            if (!authHeader) {
                ctx.status = 401;
                ctx.body = { error: 'No authorization header provided' };
                return;
            }

            const token = authHeader.split(' ')[1];
            console.log("middleware :", token)

            if (!token) {
                ctx.status = 401;
                ctx.body = { error: 'Invalid authorization header format' };
                return;
            }

            // Decode JWT and find user
            const userService = strapi.plugin('users-permissions').service('user');

            if (!userService) {
                ctx.status = 401;
                ctx.body = { error: 'Invalid token or user not found' };
                return;
            }

            // Attach user to context
            ctx.state.user = userService;
            console.log(userService);

            await next();
        } catch (err) {
            strapi.log.error('Auth Middleware Error:', err);
            ctx.status = 500;
            ctx.body = { error: 'Internal server error.' };
        }
    };
};