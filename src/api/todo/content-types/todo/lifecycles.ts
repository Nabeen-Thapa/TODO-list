// export default {
//     async afterCreate(event) {
//         const { result } = event;
//         console.log("lofecycle event:", event.result);
//         const todo = await strapi.entityService.findOne(
//             'api::todo.todo',
//             result.id,
//             { populate: { users_permissions_user: true } }
//         ) as any;

//         const userMail = todo.users_permissions_user?.email;
//         if (!userMail) return;
//         await strapi.plugin('email').service('email').send({
//             to: userMail,
//             subject: 'Todo created successfully',
//             text: `Your todo "${result.title}" was created.`,
//             html: `<p>Your todo "<strong>${result.title}</strong>" was created by \n username: ${todo.users_permissions_user?.username}</p>`,
//         });
//     },
// };