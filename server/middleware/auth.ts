import { useAdminSession } from '~/server/utils/session';

export default defineEventHandler(async (event) => {
    // Only protect /api/admin/** routes, excluding /api/admin/auth/**
    if (event.path.startsWith('/api/admin') && !event.path.startsWith('/api/admin/auth')) {
        const session = await useAdminSession(event);
        if (!session.data.user) {
            throw createError({ statusCode: 401, statusMessage: 'Unauthorized' });
        }
        // Attach user to event context for easier access
        event.context.user = session.data.user;
    }
});
