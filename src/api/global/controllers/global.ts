/**
 *  global controller
 */

import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::global.global', ({ strapi }) => ({
    async todoinfo(ctx) {
        const data = await strapi.documents('api::global.global').findFirst({
            populate: {
                favicon: {
                    fields: ["url", "documentId", "formats"]
                }
            }
        });
        ctx.body = {
            faviconFormats: data
        };
    }
}));
