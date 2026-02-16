import { useAdminSession } from '~/server/utils/session';

export default defineEventHandler(async (event) => {
    const session = await useAdminSession(event);
    if (!session.data.user) {
        throw createError({ statusCode: 401, statusMessage: 'Unauthorized' });
    }
    return { user: session.data.user };
});
