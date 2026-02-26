/**
 * todo controller
 */

import { factories } from '@strapi/strapi';

export default factories.createCoreController(
    'api::todo.todo',
    ({ strapi }) => ({
        async create(ctx) {
            const user = ctx.state.user;
            console.log("todo controller:", user);
            if (!user) return ctx.unauthorized('You must be logged in');

            const { data } = ctx.request.body;
            const newData = {
                ...data,
                users_permissions_user: user.id,
            };

            const entity = await strapi.documents('api::todo.todo').create(
                { data: newData, }
            );
            return entity;
        },
    })
);